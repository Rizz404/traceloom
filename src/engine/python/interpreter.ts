import { limit, type Located, type RunError, unsupported } from "../errors";
import { Machine, type RunOptions } from "../machine";
import type { HeapObject, Snap } from "../trace";
import { builtins, exceptions, native, notImplemented, types, unavailable, unavailableMethods } from "./builtins";
import "./modules";
import {
  bitLength,
  exactBits,
  floatDivmod,
  floatRepr,
  floorDivide,
  floorModulo,
  hashFloat,
  hashInt,
  hashTuple,
  power,
  trueDivide,
} from "./numbers";
import {
  type Argument,
  type Comprehension,
  type Expr,
  type Field,
  type FunctionCode,
  parseExpression,
  parseProgram,
  type Pattern,
  type Stmt,
} from "./parse";
import { format, formatPercent, repr, str } from "./text";
import {
  type Binding,
  Bound,
  Cls,
  Deque,
  Descriptor,
  Dict,
  Exc,
  Func,
  Hint,
  Inst,
  Iter,
  type Key,
  List,
  Module,
  Native,
  Obj,
  PySet,
  Range,
  Ranked,
  Scope,
  Slice,
  Super,
  Throw,
  Tuple,
  type Value,
  View,
} from "./values";

type Completion = null | "break" | "continue" | { value: Value };
type Node = Expr | Stmt | Pattern;

/** Bits in one int. Larger ones only come from programs that would hang. */
const MAX_BITS = 100_000;
/** CPython refuses to write longer ints, too. */
const MAX_DIGITS = 4300;

class Unhashable {
  constructor(readonly type: string) {}
}

const isInt = (v: Value | undefined): v is bigint | boolean => typeof v === "bigint" || typeof v === "boolean";
const isNumber = (v: Value | undefined): v is bigint | boolean | number => isInt(v) || typeof v === "number";

const operatorMethods: Record<string, string> = {
  "+": "add",
  "-": "sub",
  "*": "mul",
  "/": "truediv",
  "//": "floordiv",
  "%": "mod",
  "**": "pow",
  "&": "and",
  "|": "or",
  "^": "xor",
  "<<": "lshift",
  ">>": "rshift",
};

const orderMethods: Record<string, [string, string]> = {
  "<": ["__lt__", "__gt__"],
  "<=": ["__le__", "__ge__"],
  ">": ["__gt__", "__lt__"],
  ">=": ["__ge__", "__le__"],
};

/** Built-ins whose cost does not depend on the size of their data. */
const constantTime = new Set(
  "len append pop get add discard appendleft popleft setdefault isinstance keys values items iter next heappush heappop".split(" "),
);

const isConstant = (e: Expr): boolean =>
  e.type === "Constant" ||
  (e.type === "Unary" && isConstant(e.value)) ||
  (e.type === "Tuple" && e.items.every(isConstant));

export class PythonInterpreter extends Machine<Value, Scope> {
  protected readonly language = "python";
  private readonly globals = new Scope(1, null, "module");
  protected scope = this.globals;
  private serials = new WeakMap<Obj, number>();
  private lastSerial = 0;
  /** The characters of long texts, or null when each is one UTF-16 unit. */
  private wide = new Map<string, string[] | null>();
  /** Objects with a hash of their own, so that equal ones share one key. */
  private hashed = new Map<bigint, Inst[]>();
  /** Errors whose `except` block is running. */
  private handling: Exc[] = [];

  constructor(
    private readonly code: string,
    private readonly options: RunOptions = {},
  ) {
    super(options);
  }

  protected program(): void {
    const body = parseProgram(this.code, this.limits.code);
    this.change({ op: "enter", scope: 1, parent: null, kind: "global", name: "", frame: 0 });
    this.statements(body);
    this.step("end", body.at(-1) ?? { loc: null });
    const { result } = this.options;
    if (result === undefined) return;
    this.recording = false;
    const value = this.evaluate(parseExpression(result, this.code.split("\n").length + 1));
    this.result = { text: repr(this, value), key: this.exactKey(value) };
  }

  protected uncaught(e: unknown): RunError {
    // The host refuses sizes far beyond every limit.
    if (e instanceof RangeError)
      return { kind: "limit", code: "items", message: "The program asks for more than fits in memory", line: this.at?.loc?.start.line };
    if (!(e instanceof Throw)) throw e;
    const { name } = e.value.cls;
    let detail = "";
    try {
      detail = str(this, e.value);
    } catch {
      // A faulty __str__ must not hide the error itself.
    }
    return {
      kind: "runtime",
      code: name,
      detail,
      message: detail ? `${name}: ${detail}` : name,
      line: e.line?.start.line,
      column: e.line?.start.column,
    };
  }

  get position(): Located | null {
    return this.at;
  }

  // ----------------------------------------------------------- recording

  protected reference(value: Value): Snap {
    if (typeof value === "bigint")
      return bitLength(value) <= 53 ? Number(value) : { text: this.shortDigits(value) };
    if (typeof value === "number") return { text: floatRepr(value) };
    if (!(value instanceof Obj)) return value;
    if (value instanceof Bound) return this.reference(value.fn);
    if (value instanceof Native || value instanceof Module || (value instanceof Cls && value.builtin))
      return { native: value.name };
    if (value instanceof Range)
      return { text: `range(${value.start}, ${value.stop}${value.step === 1n ? "" : `, ${value.step}`})` };
    if (value instanceof View || value instanceof Descriptor) return { text: value.type };
    if (value instanceof Hint) return { text: value.name };
    if (value instanceof Super || value instanceof Slice || value instanceof Ranked) return { text: "..." };
    return this.refer(value);
  }

  protected describe(o: Obj): HeapObject {
    const { id } = o;
    const attributes = (attrs: Map<string, Value>) =>
      [...attrs]
        .filter(([, v]) => !(o instanceof Cls && (v instanceof Func || v instanceof Descriptor)))
        .map(([k, v]): [Snap, Snap] => [k, this.reference(v)]);
    if (o instanceof List) return { id, kind: "array", items: this.references(o.items) };
    if (o instanceof Tuple) return { id, kind: "array", name: "tuple", items: this.references(o.items) };
    if (o instanceof Deque) return { id, kind: "array", name: "deque", items: this.references(o.items) };
    if (o instanceof PySet)
      return { id, kind: "set", ...(o.frozen && { name: "frozenset" }), items: this.references(this.inOrder(o)) };
    if (o instanceof Dict) {
      this.changeCount += o.entries.size;
      return {
        id,
        kind: "map",
        ...(o.type !== "dict" && { name: o.type }),
        entries: [...o.entries.values()].map(([k, v]) => [this.reference(k), this.reference(v)]),
      };
    }
    if (o instanceof Func) return { id, kind: "function", name: o.name, scope: o.scope.id };
    if (o instanceof Cls) return { id, kind: "class", name: o.name, entries: attributes(o.attrs) };
    if (o instanceof Exc) {
      const message: [Snap, Snap][] = o.args.length ? [["message", this.reference(o.args[0])]] : [];
      return { id, kind: "error", name: o.cls.name, entries: [...message, ...attributes(o.attrs)] };
    }
    if (o instanceof Inst) return { id, kind: "object", name: o.cls.name, entries: attributes(o.attrs) };
    return { id, kind: "iterator", name: o instanceof Iter ? o.type : "" };
  }

  /** The program shows something that another run of real Python could show differently. */
  leaveOpen(): void {
    this.unstable = true;
  }

  lengthChanged(o: List | Deque): void {
    this.lengthWritten(o, o.items.length);
  }

  serial(o: Obj): number {
    let n = this.serials.get(o);
    if (!n) this.serials.set(o, (n = ++this.lastSerial));
    return n;
  }

  // -------------------------------------------------------------- errors

  fail(type: string, message: string): never {
    return this.throw(new Exc(exceptions[type], [message]));
  }

  failKey(key: Value): never {
    return this.throw(new Exc(exceptions.KeyError, [key]));
  }

  private throw(e: Exc): never {
    if (this.at) this.step("throw", this.at, e);
    throw new Throw(e, this.at?.loc ?? undefined);
  }

  private text(node: Node): string {
    return this.code.slice(node.start, node.end);
  }

  // --------------------------------------------------------------- names

  private newScope(kind: Scope["kind"], parent: Scope, fn: Func | null = null): Scope {
    return new Scope(++this.scopeSerial, parent, kind, fn);
  }

  /** Functions do not see the names of the class around them. */
  private get lexicalScope(): Scope {
    return this.scope.kind === "class" ? this.scope.parent! : this.scope;
  }

  private bind(scope: Scope, name: string, value: Value, kind: Binding["kind"] = "let"): boolean {
    const binding = scope.vars.get(name);
    if (binding) {
      binding.value = value;
      this.change({ op: "set", id: binding.id, value: this.snap(value) });
      return false;
    }
    const id = ++this.bindingSerial;
    scope.vars.set(name, { id, kind, value });
    this.change({ op: "bind", scope: scope.id, id, name, kind, value: this.snap(value) });
    return true;
  }

  /** The scope an assignment writes to. */
  private home(name: string): Scope {
    let s = this.scope;
    while (s.kind === "comprehension") s = s.parent!;
    const names = s.fn?.code.names;
    if (!names || s.kind !== "function") return s;
    if (names.globals.has(name)) return this.globals;
    if (!names.nonlocals.has(name)) return s;
    do s = s.parent!;
    while (!(s.kind === "function" && s.fn!.code.names.locals.has(name)));
    return s;
  }

  private lookup(name: string): Value {
    let inner = true;
    for (let s: Scope | null = this.scope; s; s = s.parent) {
      if (s.kind === "class" && s !== this.scope) continue;
      const binding = s.vars.get(name);
      if (binding) return binding.value;
      if (s.kind !== "function") continue;
      const { locals, globals } = s.fn!.code.names;
      if (globals.has(name)) {
        const global = this.globals.vars.get(name);
        if (global) return global.value;
        break;
      }
      if (locals.has(name))
        return inner
          ? this.fail("UnboundLocalError", `cannot access local variable '${name}' where it is not associated with a value`)
          : this.fail("NameError", `cannot access free variable '${name}' where it is not associated with a value in enclosing scope`);
      inner = false;
    }
    const builtin = builtins.get(name);
    if (builtin !== undefined) return builtin;
    if (unavailable.has(name)) unsupported(name, this.at);
    return this.fail("NameError", `name '${name}' is not defined`);
  }

  private unbind(name: string): void {
    const scope = this.home(name);
    const binding = scope.vars.get(name);
    if (!binding) {
      this.lookup(name);
      return this.fail("NameError", `name '${name}' is not defined`);
    }
    scope.vars.delete(name);
    this.change({ op: "unbind", scope: scope.id, id: binding.id });
  }

  // ---------------------------------------------------------- statements

  private statements(list: Stmt[]): Completion {
    for (const s of list) {
      const done = this.statement(s);
      if (done) return done;
    }
    return null;
  }

  private statement(node: Stmt): Completion {
    this.at = node;
    this.tick();
    switch (node.type) {
      case "Expression":
        if (node.value.type === "Call") this.callStatement(node, () => this.evaluate(node.value));
        else this.evaluate(node.value);
        return null;
      case "Assign":
        return this.assignment(node);
      case "Augmented":
        return this.augmentedAssignment(node);
      case "If":
        return this.statements(this.condition(node.test) ? node.body : node.otherwise);
      case "While":
        return this.while(node);
      case "For":
        return this.for(node);
      case "Match":
        return this.match(node);
      case "Pass":
        return null;
      case "Break":
      case "Continue": {
        const type = node.type === "Break" ? "break" : "continue";
        this.step(type, node);
        return type;
      }
      case "Return":
        return this.return(node);
      case "Function":
        return this.functionStatement(node);
      case "Class":
        return this.classStatement(node);
      case "Try":
        return this.try(node);
      case "Raise":
        return this.raise(node);
      case "Assert":
        return this.assert(node);
      case "Delete":
        return this.delete(node);
      case "Imports":
        return this.imports(node);
      case "Import":
        return this.import(node);
    }
  }

  private assignment(node: Extract<Stmt, { type: "Assign" }>): Completion {
    const value = this.evaluate(node.value);
    for (const target of node.targets) {
      this.at = node;
      const isNew = this.assign(target, value);
      this.step(isNew ? "declare" : "assign", node, value, this.text(target));
    }
    return null;
  }

  private augmentedAssignment(node: Extract<Stmt, { type: "Augmented" }>): Completion {
    const place = this.place(node.target);
    const old = place.get();
    const operand = this.evaluate(node.value);
    this.at = node;
    const value = this.augmented(node.operator, old, operand);
    place.set(value);
    this.step("assign", node, value, this.text(node.target));
    return null;
  }

  private while(node: Extract<Stmt, { type: "While" }>): Completion {
    while (this.condition(node.test)) {
      const done = this.statements(node.body);
      if (done === "break") return null;
      if (done && done !== "continue") return done;
    }
    return this.statements(node.otherwise);
  }

  private for(node: Extract<Stmt, { type: "For" }>): Completion {
    const constant = node.iterable.type === "Set" ? this.constantSet(node.iterable.items) : null;
    const subject = constant ?? this.evaluate(node.iterable);
    this.at = node.iterable;
    for (const value of this.iterate(subject)) {
      this.at = node.target;
      this.assign(node.target, value);
      this.step("iterate", node.target, value, this.text(node.target));
      const done = this.statements(node.body);
      if (done === "break") return null;
      if (done && done !== "continue") return done;
      this.at = node.iterable;
    }
    return this.statements(node.otherwise);
  }

  private return(node: Extract<Stmt, { type: "Return" }>): Completion {
    const value = node.value ? this.evaluate(node.value) : null;
    this.step("return", node, value);
    return { value };
  }

  private functionStatement(node: Extract<Stmt, { type: "Function" }>): Completion {
    const wrap = node.decorators.map((d) => this.evaluate(d));
    let value: Value = this.makeFunction(node.fn);
    this.at = node;
    for (const d of wrap.reverse()) value = this.call(d, [value]);
    this.bind(this.home(node.fn.name), node.fn.name, value, "function");
    return null;
  }

  private classStatement(node: Extract<Stmt, { type: "Class" }>): Completion {
    const wrap = node.decorators.map((d) => this.evaluate(d));
    let value: Value = this.makeClass(node);
    this.at = node;
    for (const d of wrap.reverse()) value = this.call(d, [value]);
    this.bind(this.home(node.name), node.name, value, "class");
    this.step("declare", node, value, node.name);
    return null;
  }

  private assert(node: Extract<Stmt, { type: "Assert" }>): Completion {
    if (this.truthy(this.evaluate(node.test))) return null;
    const args = node.message ? [this.evaluate(node.message)] : [];
    this.at = node;
    return this.throw(new Exc(exceptions.AssertionError, args));
  }

  private delete(node: Extract<Stmt, { type: "Delete" }>): Completion {
    for (const target of node.targets) {
      this.at = node;
      if (target.type === "Name") this.unbind(target.name);
      else this.place(target).delete();
      this.step("mutate", node, undefined, this.text(target));
    }
    return null;
  }

  private imports(node: Extract<Stmt, { type: "Imports" }>): Completion {
    for (const item of node.items) this.statement(item);
    return null;
  }

  private import(node: Extract<Stmt, { type: "Import" }>): Completion {
    const module = types.modules.get(node.module);
    if (!module) return unsupported(`import ${node.module}`, node);
    const value = node.name ? this.member(module, node.name) : module;
    this.bind(this.home(node.as), node.as, value, "import");
    return null;
  }

  private condition(node: Expr): boolean {
    const result = this.truthy(this.evaluate(node));
    this.step("condition", node, result);
    return result;
  }

  private raise(node: Extract<Stmt, { type: "Raise" }>): never {
    if (!node.value) {
      const current = this.handling.at(-1);
      if (!current) return this.fail("RuntimeError", "No active exception to reraise");
      return this.throw(current);
    }
    let value = this.evaluate(node.value);
    if (node.cause) this.evaluate(node.cause);
    this.at = node;
    if (value instanceof Cls && value.extends(exceptions.BaseException)) value = this.call(value, []);
    if (!(value instanceof Exc)) return this.fail("TypeError", "exceptions must derive from BaseException");
    return this.throw(value);
  }

  private try(node: Extract<Stmt, { type: "Try" }>): Completion {
    let done: Completion = null;
    let thrown: Throw | undefined;
    const attempt = (body: () => Completion) => {
      thrown = undefined;
      try {
        done = body();
      } catch (e) {
        if (!(e instanceof Throw)) throw e;
        thrown = e;
      }
    };
    attempt(() => this.statements(node.body));
    if (thrown) {
      const original: Throw = thrown;
      const { value } = original;
      attempt(() => {
        for (const handler of node.handlers) {
          this.at = handler;
          if (handler.error && !this.catches(this.evaluate(handler.error), value)) continue;
          if (handler.name) this.bind(this.home(handler.name), handler.name, value);
          this.step("catch", handler, value);
          this.handling.push(value);
          try {
            return this.statements(handler.body);
          } finally {
            this.handling.pop();
            if (handler.name && this.home(handler.name).vars.has(handler.name)) this.unbind(handler.name);
          }
        }
        throw original;
      });
    } else if (!done) attempt(() => this.statements(node.otherwise));
    const override = this.statements(node.last);
    if (override) return override;
    if (thrown) throw thrown;
    return done;
  }

  private catches(type: Value, e: Exc): boolean {
    if (type instanceof Tuple) return type.items.some((t) => this.catches(t, e));
    if (type instanceof Cls && type.extends(exceptions.BaseException)) return e.cls.extends(type);
    return this.fail("TypeError", "catching classes that do not inherit from BaseException is not allowed");
  }

  // --------------------------------------------------------------- match

  private match(node: Extract<Stmt, { type: "Match" }>): Completion {
    const subject = this.evaluate(node.subject);
    for (const { pattern, guard, body } of node.cases) {
      this.at = pattern;
      const matches = this.matches(pattern, subject) && (!guard || this.truthy(this.evaluate(guard)));
      this.step("condition", pattern, matches);
      if (matches) return this.statements(body);
    }
    return null;
  }

  private matches(pattern: Pattern, value: Value): boolean {
    this.tick();
    switch (pattern.type) {
      case "Value": {
        const wanted = this.evaluate(pattern.value);
        return wanted === null || typeof wanted === "boolean" ? wanted === value : this.equals(wanted, value);
      }
      case "Capture":
        if (pattern.pattern && !this.matches(pattern.pattern, value)) return false;
        if (pattern.name) this.bind(this.home(pattern.name), pattern.name, value);
        return true;
      case "Either":
        return pattern.options.some((p) => this.matches(p, value));
      case "Sequence": {
        if (!(value instanceof List || value instanceof Tuple || value instanceof Deque)) return false;
        const { items } = value;
        const rest = pattern.items.findIndex((p) => p.type === "Rest");
        if (rest < 0)
          return items.length === pattern.items.length && pattern.items.every((p, i) => this.matches(p, items[i]));
        const after = pattern.items.length - rest - 1;
        if (items.length < rest + after) return false;
        const { name } = pattern.items[rest] as Extract<Pattern, { type: "Rest" }>;
        return (
          pattern.items.slice(0, rest).every((p, i) => this.matches(p, items[i])) &&
          pattern.items.slice(rest + 1).every((p, i) => this.matches(p, items[items.length - after + i])) &&
          (!name || (this.bind(this.home(name), name, new List(items.slice(rest, items.length - after))), true))
        );
      }
      default:
        return unsupported("this pattern", pattern);
    }
  }

  // ---------------------------------------------------------- assignment

  /** Returns whether it created a variable. */
  private assign(target: Expr, value: Value, into?: Scope): boolean {
    switch (target.type) {
      case "Name":
        return this.bind(into ?? this.home(target.name), target.name, value);
      case "Tuple":
      case "List": {
        let isNew = false;
        this.unpack(target.items, value).forEach((v, i) => {
          const item = target.items[i];
          if (this.assign(item.type === "Starred" ? item.value : item, v, into)) isNew = true;
        });
        return isNew;
      }
      default:
        this.place(target).set(value);
        return false;
    }
  }

  private unpack(targets: Expr[], value: Value): Value[] {
    if (!this.isIterable(value))
      return this.fail("TypeError", `cannot unpack non-iterable ${this.typeOf(value).name} object`);
    const star = targets.findIndex((t) => t.type === "Starred");
    const wanted = targets.length - (star < 0 ? 0 : 1);
    const values: Value[] = [];
    for (const v of this.iterate(value)) {
      this.checkSize(values.push(v));
      if (star < 0 && values.length > wanted) {
        const sized = value instanceof List || value instanceof Tuple || value instanceof Dict;
        const got = sized ? `, got ${value instanceof Dict ? value.entries.size : value.items.length}` : "";
        this.fail("ValueError", `too many values to unpack (expected ${wanted}${got})`);
      }
    }
    if (values.length < wanted)
      this.fail(
        "ValueError",
        `not enough values to unpack (expected ${star < 0 ? "" : "at least "}${wanted}, got ${values.length})`,
      );
    if (star < 0) return values;
    const after = wanted - star;
    const middle = new List(values.slice(star, values.length - after));
    return [...values.slice(0, star), middle, ...values.slice(values.length - after)];
  }

  /** A place that can be read and written, with its object and index evaluated once. */
  private place(node: Expr): { get: () => Value; set: (v: Value) => void; delete: () => void } {
    const at = <T>(run: () => T) => {
      this.at = node;
      return run();
    };
    if (node.type === "Name")
      return {
        get: () => at(() => this.lookup(node.name)),
        set: (v) => at(() => void this.bind(this.home(node.name), node.name, v)),
        delete: () => this.unbind(node.name),
      };
    if (node.type === "Attribute") {
      const object = this.evaluate(node.object);
      return {
        get: () => at(() => this.getAttribute(object, node.name)),
        set: (v) => at(() => this.setAttribute(object, node.name, v)),
        delete: () => at(() => this.deleteAttribute(object, node.name)),
      };
    }
    if (node.type !== "Subscript") return unsupported("assigning to this", node);
    const object = this.evaluate(node.object);
    const index = this.evaluate(node.index);
    return {
      get: () => at(() => this.getItem(object, index)),
      set: (v) => at(() => this.setItem(object, index, v)),
      delete: () => at(() => this.deleteItem(object, index)),
    };
  }

  // --------------------------------------------------------- expressions

  evaluate(node: Expr): Value {
    this.at = node;
    this.tick();
    switch (node.type) {
      case "Constant":
        return node.value;
      case "Name":
        return this.lookup(node.name);
      case "Format":
        return this.formatted(node.parts);
      case "List":
        return new List(this.list(node.items));
      case "Tuple":
        return new Tuple(this.list(node.items));
      case "Set":
        return this.setLiteral(node);
      case "Dict":
        return this.dictLiteral(node);
      case "Comprehension":
        return this.comprehension(node);
      case "Lambda":
        return this.makeFunction(node.fn);
      case "Conditional":
        return this.evaluate(this.condition(node.test) ? node.then : node.otherwise);
      case "Logical":
        return this.logical(node);
      case "Unary":
        return this.unaryNode(node);
      case "Binary":
        return this.binaryNode(node);
      case "Compare":
        return this.comparison(node);
      case "Walrus":
        return this.walrus(node);
      case "Attribute":
        return this.attribute(node);
      case "Subscript":
        return this.subscript(node);
      case "Slice":
        return this.slice(node);
      case "Call":
        return this.callNode(node);
      case "Starred":
        return this.fail("SyntaxError", "can't use starred expression here");
    }
  }

  private setLiteral(node: Extract<Expr, { type: "Set" }>): Value {
    const constant = this.constantSet(node.items);
    const set = new PySet();
    if (constant) this.merge(set, constant);
    else for (const v of this.list(node.items)) this.setAdd(set, v);
    return set;
  }

  private dictLiteral(node: Extract<Expr, { type: "Dict" }>): Value {
    const dict = new Dict();
    for (const [k, v] of node.entries) {
      if (k) {
        const key = this.evaluate(k);
        this.dictSet(dict, key, this.evaluate(v), false);
        continue;
      }
      const source = this.evaluate(v);
      if (!(source instanceof Dict)) return this.fail("TypeError", `'${this.typeOf(source).name}' object is not a mapping`);
      for (const [key, value] of source.entries.values()) this.dictSet(dict, key, value, false);
    }
    return dict;
  }

  private unaryNode(node: Extract<Expr, { type: "Unary" }>): Value {
    const value = this.evaluate(node.value);
    this.at = node;
    return this.unary(node.operator, value);
  }

  private binaryNode(node: Extract<Expr, { type: "Binary" }>): Value {
    const left = this.evaluate(node.left);
    const right = this.evaluate(node.right);
    this.at = node;
    return this.binary(node.operator, left, right);
  }

  private comparison(node: Extract<Expr, { type: "Compare" }>): Value {
    let left = this.evaluate(node.left);
    let result: Value = true;
    for (const { operator, right } of node.rest) {
      const value = this.evaluate(right);
      this.at = node;
      result = this.compare(operator, left, value);
      if (!this.truthy(result)) return result;
      left = value;
    }
    return result;
  }

  private walrus(node: Extract<Expr, { type: "Walrus" }>): Value {
    const value = this.evaluate(node.value);
    const isNew = this.assign(node.target, value);
    this.step(isNew ? "declare" : "assign", node, value, this.text(node.target));
    return value;
  }

  private attribute(node: Extract<Expr, { type: "Attribute" }>): Value {
    const object = this.evaluate(node.object);
    this.at = node;
    return this.getAttribute(object, node.name);
  }

  private subscript(node: Extract<Expr, { type: "Subscript" }>): Value {
    const object = this.evaluate(node.object);
    const index = this.evaluate(node.index);
    this.at = node;
    return this.getItem(object, index);
  }

  private slice(node: Extract<Expr, { type: "Slice" }>): Value {
    const part = (e?: Expr) => (e ? this.evaluate(e) : null);
    return new Slice(part(node.from), part(node.to), part(node.step));
  }

  private logical(node: Extract<Expr, { type: "Logical" }>): Value {
    const left = this.evaluate(node.left);
    return this.truthy(left) === (node.operator === "and") ? this.evaluate(node.right) : left;
  }

  private list(nodes: Expr[]): Value[] {
    const out: Value[] = [];
    for (const n of nodes) {
      if (n.type === "Starred") for (const v of this.iterate(this.evaluate(n.value))) out.push(v);
      else out.push(this.evaluate(n));
      this.checkSize(out.length);
    }
    return out;
  }

  /** CPython builds a literal of three or more constants ahead of time, which affects its order. */
  private constantSet(items: Expr[]): PySet | null {
    if (items.length < 3 || !items.every(isConstant)) return null;
    const set = new PySet();
    for (const v of this.list(items)) this.setAdd(set, v);
    set.table?.fromConstants();
    return set;
  }

  private formatted(parts: (string | Field)[]): string {
    let out = "";
    for (const part of parts) {
      if (typeof part === "string") out += part;
      else {
        const value = this.evaluate(part.value);
        const { conversion } = part;
        const spec = this.formatted(part.spec);
        out += format(this, !conversion ? value : conversion === "s" ? str(this, value) : repr(this, value), spec);
      }
      this.checkText(out.length);
    }
    this.tick(out.length >> 6);
    return out;
  }

  private comprehension(node: Expr & Comprehension): Value {
    const first = this.evaluate(node.clauses[0].iterable);
    const source = this.iterate(first);
    const scope = this.newScope("comprehension", this.lexicalScope);
    const { kind } = node;
    if (kind === "generator") return new Iter("generator", this.generate(node, scope, source));
    return this.inScope(scope, "loop", `${kind} comprehension`, () => {
      const items = this.produce(node, 0, source);
      if (kind === "dict") {
        const dict = new Dict();
        for (const v of items) {
          const [key, value] = (v as Tuple).items;
          this.dictSet(dict, key, value, false);
        }
        return dict;
      }
      if (kind === "set") {
        const set = new PySet();
        for (const v of items) this.setAdd(set, v);
        return set;
      }
      const out: Value[] = [];
      for (const v of items) this.checkSize(out.push(v));
      return new List(out);
    });
  }

  private *produce(node: Expr & Comprehension, index: number, source: Iterable<Value>): Generator<Value> {
    const { target, tests } = node.clauses[index];
    for (const value of source) {
      this.at = target;
      this.assign(target, value, this.scope);
      this.step("iterate", target, value, this.text(target));
      if (!tests.every((t) => this.condition(t))) continue;
      const next = node.clauses[index + 1];
      if (next) yield* this.produce(node, index + 1, this.iterate(this.evaluate(next.iterable)));
      else {
        const element = this.evaluate(node.element);
        yield node.value ? new Tuple([element, this.evaluate(node.value)]) : element;
      }
    }
  }

  /** Runs a generator expression piece by piece: its scope is only entered while it runs. */
  private *generate(node: Expr & Comprehension, scope: Scope, source: Iterable<Value>): Generator<Value> {
    const items = this.produce(node, 0, source);
    for (;;) {
      const next = this.inScope(scope, "loop", "generator", () => {
        for (const [name, { id, kind, value }] of scope.vars)
          this.change({ op: "bind", scope: scope.id, id, name, kind, value: this.snap(value) });
        return items.next();
      });
      if (next.done) return;
      yield next.value;
    }
  }

  // ----------------------------------------------------------- functions

  private makeFunction(code: FunctionCode): Func {
    const defaults = new Map<string, Value>();
    for (const p of code.parameters) if (p.default) defaults.set(p.name, this.evaluate(p.default));
    const scope = this.lexicalScope;
    for (let s: Scope | null = scope; s && !s.captured; s = s.parent) s.captured = true;
    return new Func(code.name, code, scope, defaults);
  }

  private callNode(node: Extract<Expr, { type: "Call" }>): Value {
    const callee = this.evaluate(node.callee);
    const { args, named } = this.arguments(node.args);
    this.at = node;
    const value = this.call(callee, args, named);
    if (this.didMutate) this.step("mutate", node, value, this.text(node.callee));
    return value;
  }

  private arguments(nodes: Argument[]): { args: Value[]; named: Map<string, Value> } {
    const args: Value[] = [];
    const named = new Map<string, Value>();
    for (const { spread, name, value: node } of nodes) {
      const value = this.evaluate(node);
      if (spread === "*") for (const v of this.iterate(value)) this.checkSize(args.push(v));
      else if (spread) {
        if (!(value instanceof Dict)) return this.fail("TypeError", "argument after ** must be a mapping");
        for (const [k, v] of value.entries.values()) {
          if (typeof k !== "string") return this.fail("TypeError", "keywords must be strings");
          if (named.has(k)) this.fail("TypeError", `got multiple values for keyword argument '${k}'`);
          named.set(k, v);
        }
      } else if (name) {
        if (named.has(name)) this.fail("TypeError", `got multiple values for keyword argument '${name}'`);
        named.set(name, value);
      } else args.push(value);
    }
    return { args, named };
  }

  call(fn: Value, args: Value[], named: Map<string, Value> = new Map()): Value {
    if (fn instanceof Native) return this.native(fn, args, named);
    if (fn instanceof Func) return this.invoke(fn, args, named);
    if (fn instanceof Bound) return this.call(fn.fn, [fn.self, ...args], named);
    if (fn instanceof Cls) return this.construct(fn, args, named);
    if (fn instanceof Hint) return fn;
    const own = fn instanceof Inst && this.special(fn, "__call__");
    if (own) return this.call(own, args, named);
    return this.fail("TypeError", `'${this.typeOf(fn).name}' object is not callable`);
  }

  private native(fn: Native, given: Value[], named: Map<string, Value>): Value {
    const node = this.at;
    const { names, byName, required, keywordOnly, rest, keywords } = fn.signature;
    const { name } = fn;
    const args = given.slice(0, keywordOnly);
    const extra = given.slice(keywordOnly);
    const shift = fn.owner ? 1 : 0;
    const title = fn.owner ? `${fn.owner}.${name}` : name;
    /** The words CPython uses for a wrong number of arguments. */
    const miscounted = (bound: "least" | "most", wanted: number) => {
      const got = Math.max(0, given.length - shift);
      const plural = wanted === 1 ? "argument" : "arguments";
      if (names.length > keywordOnly && !wanted) return this.fail("TypeError", `${name}() takes no positional arguments`);
      if (keywordOnly !== required || rest) return this.fail("TypeError", `${name} expected at ${bound} ${wanted} ${plural}, got ${got}`);
      if (names.length > keywordOnly) return this.fail("TypeError", `${name} expected ${wanted} ${plural}, got ${got}`);
      const exact = wanted === 1 ? "exactly one argument" : wanted ? `exactly ${wanted} arguments` : "no arguments";
      return this.fail("TypeError", `${title}() takes ${exact} (${got} given)`);
    };
    if (extra.length && !rest) miscounted("most", keywordOnly - shift);
    const others = new Map<string, Value>();
    for (const [k, v] of named) {
      const i = byName.has(k) ? names.indexOf(k) : -1;
      if (i >= 0) {
        if (args[i] !== undefined) this.fail("TypeError", `argument for ${name}() given by name ('${k}') and position (${i + 1 - shift})`);
        args[i] = v;
      } else if (keywords) others.set(k, v);
      else this.fail("TypeError", `${name}() got an unexpected keyword argument '${k}'`);
    }
    if (given.length < required && args.filter((a) => a !== undefined).length < required) {
      if (!given.length && shift) this.fail("TypeError", `unbound method ${title}() needs an argument`);
      miscounted("least", required - shift);
    }
    this.tick(1 + (constantTime.has(name) ? 0 : given.reduce<number>((sum, v) => sum + this.weight(v), 0)));
    const result = fn.run(this, args, extra, others);
    this.at = node;
    if (result instanceof List) this.checkSize(result.items.length);
    else if (typeof result === "string") {
      this.checkText(result.length);
      this.tick(result.length >> 6);
    }
    return result;
  }

  /** Built-ins cost as much as the data they walk through. */
  private weight(v: Value): number {
    if (typeof v === "string") return v.length >> 4;
    if (v instanceof List || v instanceof Tuple || v instanceof Deque) return v.items.length >> 2;
    if (v instanceof Dict) return v.entries.size >> 2;
    if (v instanceof PySet) return v.values.size >> 2;
    return 0;
  }

  private invoke(fn: Func, args: Value[], named: Map<string, Value>, label = fn.name): Value {
    const { body, parameters } = fn.code;
    const callNode = this.at ?? {};
    const values = this.matchArguments(fn, args, named);
    const scope = this.newScope("function", fn.scope, fn);
    scope.self = args[0];
    return this.inCall(scope, label, callNode, () => {
      for (const { name } of parameters) this.bind(scope, name, values.get(name)!, "param");
      this.step("call", callNode, undefined, label);
      if (!Array.isArray(body)) {
        const value = this.evaluate(body);
        this.step("return", body, value);
        return value;
      }
      const done = this.statements(body);
      return done && typeof done === "object" ? done.value : null;
    });
  }

  private matchArguments(fn: Func, args: Value[], named: Map<string, Value>): Map<string, Value> {
    const { parameters } = fn.code;
    const title = `${fn.home ? `${fn.home.name}.` : ""}${fn.name}()`;
    const values = new Map<string, Value>();
    const positional = parameters.filter((p) => p.kind === "normal" || p.kind === "positional");
    const list = (names: string[]) =>
      names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;

    positional.slice(0, args.length).forEach((p, i) => values.set(p.name, args[i]));
    const rest = parameters.find((p) => p.kind === "rest");
    if (rest) values.set(rest.name, new Tuple(args.slice(positional.length)));

    const others = parameters.find((p) => p.kind === "keywords");
    const extra = new Dict();
    if (others) values.set(others.name, extra);
    for (const [name, value] of named) {
      const p = parameters.find((q) => q.name === name && (q.kind === "normal" || q.kind === "keyword"));
      if (!p) {
        if (others) this.dictSet(extra, name, value, false);
        else if (positional.some((q) => q.name === name))
          this.fail("TypeError", `${title} got some positional-only arguments passed as keyword arguments: '${name}'`);
        else this.fail("TypeError", `${title} got an unexpected keyword argument '${name}'`);
      } else if (values.has(name)) this.fail("TypeError", `${title} got multiple values for argument '${name}'`);
      else values.set(name, value);
    }

    if (args.length > positional.length && !rest) {
      const optional = positional.filter((p) => fn.defaults.has(p.name)).length;
      const most = positional.length;
      const range = optional ? `from ${most - optional} to ${most}` : `${most}`;
      this.fail(
        "TypeError",
        `${title} takes ${range} positional argument${most === 1 && !optional ? "" : "s"} but ${args.length} ${args.length === 1 ? "was" : "were"} given`,
      );
    }
    for (const p of parameters) {
      const fallback = fn.defaults.get(p.name);
      if (!values.has(p.name) && fallback !== undefined) values.set(p.name, fallback);
    }
    for (const kind of ["positional", "keyword-only"]) {
      const missing = parameters
        .filter((p) => !values.has(p.name) && (p.kind === "keyword") === (kind === "keyword-only"))
        .map((p) => `'${p.name}'`);
      if (missing.length)
        this.fail(
          "TypeError",
          `${title} missing ${missing.length} required ${kind} argument${missing.length > 1 ? "s" : ""}: ${list(missing)}`,
        );
    }
    return values;
  }

  // ------------------------------------------------------------- classes

  private makeClass(node: Extract<Stmt, { type: "Class" }>): Cls {
    const bases = node.bases.map((b) => this.evaluate(b)).filter((b) => !(b instanceof Hint) && b !== types.object);
    this.at = node;
    if (bases.length > 1) unsupported("multiple inheritance", node);
    const parent = bases[0] ?? types.object;
    if (!(parent instanceof Cls)) return this.fail("TypeError", "a class can only extend another class");
    if (parent.builtin && parent !== types.object && !parent.extends(exceptions.BaseException))
      unsupported(`extending ${parent.name}`, node);
    const cls = new Cls(node.name, parent);
    const scope = this.newScope("class", this.scope);
    this.inScope(scope, "class", node.name, () => this.statements(node.body));
    for (const [name, { value }] of scope.vars) {
      if (name === "__new__") unsupported("__new__", node);
      cls.attrs.set(name, value);
      const fn = value instanceof Descriptor ? value.fn : value;
      for (const f of [fn, value instanceof Descriptor ? value.setter : null])
        if (f instanceof Func && !f.home && f.scope === this.lexicalScope) f.home = cls;
    }
    return cls;
  }

  private construct(cls: Cls, args: Value[], named: Map<string, Value>): Value {
    if (cls.make) return this.native(cls.make, args, named);
    const isError = cls.extends(exceptions.BaseException);
    if (cls.builtin && !isError && cls !== types.object)
      return this.fail("TypeError", `cannot create '${cls.name}' instances`);
    const self = isError ? new Exc(cls, args) : new Inst(cls);
    const init = cls.find("__init__");
    if (init instanceof Func) {
      const result = this.invoke(init, [self, ...args], named, `${init.home?.name ?? cls.name}.__init__`);
      if (result !== null) this.fail("TypeError", `__init__() should return None, not '${this.typeOf(result).name}'`);
    } else if (named.size || (args.length && !isError)) this.fail("TypeError", `${cls.name}() takes no arguments`);
    return self;
  }

  /** `super()` finds the running method and its first argument. */
  makeSuper(from: Value | undefined, self: Value | undefined): Super {
    if (from instanceof Cls && self !== undefined) return new Super(from.parent, self);
    for (let s: Scope | null = this.scope; s; s = s.parent)
      if (s.fn?.home && s.self !== undefined) return new Super(s.fn.home.parent, s.self);
    return this.fail("RuntimeError", "super(): no arguments");
  }

  typeOf(v: Value): Cls {
    if (v === null) return types.NoneType;
    if (typeof v === "boolean") return types.bool;
    if (typeof v === "bigint") return types.int;
    if (typeof v === "number") return types.float;
    if (typeof v === "string") return types.str;
    if (v instanceof Inst) return v.cls;
    if (v instanceof List) return types.list;
    if (v instanceof Tuple) return types.tuple;
    if (v instanceof Dict) return types[v.type];
    if (v instanceof PySet) return v.frozen ? types.frozenset : types.set;
    if (v instanceof Deque) return types.deque;
    if (v instanceof Range) return types.range;
    if (v instanceof Cls) return types.type;
    if (v instanceof Func) return types.function;
    if (v instanceof Bound) return types.method;
    if (v instanceof Native) return types.builtin_function_or_method;
    if (v instanceof Module) return types.module;
    if (v instanceof View || v instanceof Iter) return types.named(v.type);
    return types.object;
  }

  /** A method such as `__len__` that the learner's own class defines. */
  special(o: Inst, name: string): Value | undefined {
    for (let c: Cls | null = o.cls; c && !c.builtin; c = c.parent) {
      const found = c.attrs.get(name);
      if (found instanceof Func) return new Bound(found, o);
      if (found !== undefined) return found ?? undefined;
    }
  }

  expectText(value: Value, o: Inst, name: string): string {
    if (typeof value === "string") return value;
    return this.fail("TypeError", `${o.cls.name}.${name}() must return a str, not ${this.typeOf(value).name}`);
  }

  // ---------------------------------------------------------- attributes

  private bound(found: Value, self: Value, cls: Cls): Value {
    if (found instanceof Func || (found instanceof Native && found.owner)) return new Bound(found, self);
    if (!(found instanceof Descriptor)) return found;
    if (found.type === "property") return this.call(found.fn, [self]);
    return found.type === "staticmethod" ? found.fn : new Bound(found.fn, cls);
  }

  private member(module: Module, name: string): Value {
    return module.members.get(name) ?? unsupported(`${module.name}.${name}`, this.at);
  }

  private getAttribute(o: Value, name: string): Value {
    if (o instanceof Module) return this.member(o, name);
    if (o instanceof Super) {
      const found = o.from?.find(name);
      const cls = o.self instanceof Cls ? o.self : this.typeOf(o.self);
      if (found !== undefined) return this.bound(found, o.self, cls);
      return this.missing(o, name, "'super' object");
    }
    if (o instanceof Cls) {
      if (name === "__name__" || name === "__qualname__") return o.name;
      const found = o.find(name);
      if (found instanceof Descriptor && found.type !== "property") return this.bound(found, o, o);
      return found ?? this.missing(o, name, `type object '${o.name}'`);
    }
    const cls = this.typeOf(o);
    const found = cls.find(name);
    if (found instanceof Descriptor && found.type === "property") return this.bound(found, o, cls);
    if (o instanceof Inst) {
      const own = o.attrs.get(name);
      if (own !== undefined) return own;
      if (o instanceof Exc && name === "args") return new Tuple(o.args);
    }
    if (found !== undefined) return this.bound(found, o, cls);
    if (name === "__class__") return cls;
    if ((o instanceof Func || o instanceof Native) && name === "__name__") return o.name;
    if (o instanceof Bound && name === "__name__") return this.getAttribute(o.fn, name);
    if (o instanceof Native && o.members?.has(name)) return o.members.get(name)!;
    if (o instanceof Range && (name === "start" || name === "stop" || name === "step")) return o[name];
    if (o instanceof Descriptor && name === "setter")
      return native("setter", "fn", (_, [fn]) => new Descriptor("property", o.fn, fn));
    if (o instanceof Deque && name === "maxlen") return o.max === null ? null : BigInt(o.max);
    return this.missing(o, name, `'${cls.name}' object`);
  }

  private missing(o: Value, name: string, what: string): never {
    if (/^__\w+__$/.test(name) || (!(o instanceof Inst) && unavailableMethods.has(name))) unsupported(name, this.at);
    return this.fail("AttributeError", `${what} has no attribute '${name}'`);
  }

  private setAttribute(o: Value, name: string, value: Value): void {
    if (o instanceof Func || o instanceof Native || o instanceof Module || (o instanceof Cls && o.builtin))
      unsupported("changing the attributes of this value", this.at);
    if (/^__\w+__$/.test(name)) unsupported(`assigning to ${name}`, this.at);
    if (!(o instanceof Inst || o instanceof Cls))
      return this.fail("AttributeError", `'${this.typeOf(o).name}' object has no attribute '${name}' and no __dict__ for setting new attributes`);
    const found = o instanceof Inst && o.cls.find(name);
    if (found instanceof Descriptor && found.type === "property") {
      if (!found.setter)
        this.fail("AttributeError", `property '${name}' of '${this.typeOf(o).name}' object has no setter`);
      this.call(found.setter, [o, value]);
      return;
    }
    this.checkSize(o.attrs.size + 1);
    o.attrs.set(name, value);
    this.entryWritten(o, name, value);
    // Plain writes become an "assign" step, not a "mutate" step.
    this.didMutate = false;
  }

  private deleteAttribute(o: Value, name: string): void {
    if (!(o instanceof Inst) || !o.attrs.delete(name)) this.missing(o, name, `'${this.typeOf(o).name}' object`);
    this.mutated(o as Inst);
  }

  // --------------------------------------------------------------- items

  /** `size` is the length of the sequence; negative indexes count from its end. */
  private index(v: Value, size: number, type: string, action = "index"): number {
    if (!isInt(v))
      return this.fail(
        "TypeError",
        type === "string"
          ? `string indices must be integers, not '${this.typeOf(v).name}'`
          : `${type} indices must be integers or slices, not ${this.typeOf(v).name}`,
      );
    const i = Number(v);
    const at = i < 0 ? i + size : i;
    if (at < 0 || at >= size) this.fail("IndexError", `${type} ${action} out of range`);
    return at;
  }

  /** Where a slice starts and stops, inside a sequence of this size. */
  private edges(slice: Slice, size: bigint): { from: bigint; to: bigint; step: bigint } {
    const part = (v: Value): bigint | null => {
      if (v === null) return null;
      return isInt(v) ? BigInt(v) : this.fail("TypeError", "slice indices must be integers or None or have an __index__ method");
    };
    const step = part(slice.step) ?? 1n;
    if (!step) this.fail("ValueError", "slice step cannot be zero");
    const [low, high] = step > 0n ? [0n, size] : [-1n, size - 1n];
    const clamp = (v: bigint | null, fallback: bigint) => {
      if (v === null) return fallback;
      const at = v < 0n ? v + size : v;
      return at < low ? low : at > high ? high : at;
    };
    const from = clamp(part(slice.from), step > 0n ? low : high);
    return { from, to: clamp(part(slice.to), step > 0n ? high : low), step };
  }

  /** The positions a slice selects. */
  private positions(slice: Slice, size: number): { from: number; step: number; count: number } {
    const { from, to, step } = this.edges(slice, BigInt(size));
    const count = Number(new Range(from, to, step).length);
    this.tick(count >> 2);
    return { from: Number(from), step: Number(step), count };
  }

  private sliced<T>(items: ArrayLike<T>, slice: Slice): T[] {
    const { from, step, count } = this.positions(slice, items.length);
    return Array.from({ length: count }, (_, i) => items[from + i * step]);
  }

  getItem(o: Value, index: Value): Value {
    if (typeof o === "string") {
      const units = this.characters(o);
      if (!(index instanceof Slice)) return units[this.index(index, units.length, "string")];
      const { from, step, count } = this.positions(index, units.length);
      if (step === 1 && typeof units === "string") return units.slice(from, from + count);
      return Array.from({ length: count }, (_, i) => units[from + i * step]).join("");
    }
    if (o instanceof List)
      return index instanceof Slice
        ? new List(this.sliced(o.items, index))
        : o.items[this.index(index, o.items.length, "list")];
    if (o instanceof Tuple)
      return index instanceof Slice
        ? new Tuple(this.sliced(o.items, index))
        : o.items[this.index(index, o.items.length, "tuple")];
    if (o instanceof Dict) {
      const found = o.entries.get(this.keyOf(index, "dict key"));
      if (found) return found[1];
      if (o.type === "Counter") return 0n;
      if (o.factory === null) return this.failKey(index);
      const value = this.call(o.factory, []);
      this.dictSet(o, index, value);
      return value;
    }
    if (o instanceof Deque) {
      if (!isInt(index)) this.fail("TypeError", `sequence index must be integer, not '${this.typeOf(index).name}'`);
      return o.items[this.index(index, o.items.length, "deque")];
    }
    if (o instanceof Range) {
      if (index instanceof Slice) {
        // Exact, because a range can be far longer than a list.
        const { from, to, step } = this.edges(index, o.length);
        return new Range(o.start + from * o.step, o.start + to * o.step, o.step * step);
      }
      if (!isInt(index)) return this.fail("TypeError", `range indices must be integers or slices, not ${this.typeOf(index).name}`);
      const given = BigInt(index);
      const i = given < 0n ? given + o.length : given;
      return i < 0n || i >= o.length ? this.fail("IndexError", "range object index out of range") : o.start + i * o.step;
    }
    if (o instanceof Hint || o instanceof Cls) return new Hint(o.name);
    const own = o instanceof Inst && this.special(o, "__getitem__");
    if (own) return this.call(own, [index]);
    return this.fail("TypeError", `'${this.typeOf(o).name}' object is not subscriptable`);
  }

  private setItem(o: Value, index: Value, value: Value): void {
    if (o instanceof Dict) this.dictSet(o, index, value);
    else if (o instanceof List && index instanceof Slice) this.setSlice(o, index, value);
    else if (o instanceof List || o instanceof Deque) {
      const [type, action] = o instanceof List ? ["list", "assignment index"] : ["deque", "index"];
      const i = this.index(index, o.items.length, type, action);
      o.items[i] = value;
      this.itemWritten(o, i, value);
    } else {
      const own = o instanceof Inst && this.special(o, "__setitem__");
      if (!own) return this.fail("TypeError", `'${this.typeOf(o).name}' object does not support item assignment`);
      this.call(own, [index, value]);
    }
    // Plain writes become an "assign" step, not a "mutate" step.
    this.didMutate = false;
  }

  private setSlice(o: List, slice: Slice, value: Value): void {
    if (!this.isIterable(value)) this.fail("TypeError", "must assign iterable to extended slice");
    const values = this.collect(value);
    const { from, step, count } = this.positions(slice, o.items.length);
    if (step === 1) {
      this.checkSize(o.items.length - count + values.length);
      o.items = [...o.items.slice(0, from), ...values, ...o.items.slice(from + count)];
    } else {
      if (values.length !== count)
        this.fail("ValueError", `attempt to assign sequence of size ${values.length} to extended slice of size ${count}`);
      values.forEach((v, i) => (o.items[from + i * step] = v));
    }
    this.mutated(o);
  }

  private deleteItem(o: Value, index: Value): void {
    if (o instanceof Dict) {
      if (!o.entries.delete(this.keyOf(index, "dict key"))) this.failKey(index);
    } else if (o instanceof List || o instanceof Deque) {
      if (index instanceof Slice) {
        const { from, step, count } = this.positions(index, o.items.length);
        const gone = new Set(Array.from({ length: count }, (_, i) => from + i * step));
        o.items = o.items.filter((_, i) => !gone.has(i));
      } else o.items.splice(this.index(index, o.items.length, o instanceof List ? "list" : "deque", "assignment index"), 1);
    } else {
      const own = o instanceof Inst && this.special(o, "__delitem__");
      if (!own) return this.fail("TypeError", `'${this.typeOf(o).name}' object doesn't support item deletion`);
      return void this.call(own, [index]);
    }
    this.mutated(o);
  }

  dictSet(dict: Dict, key: Value, value: Value, record = true): void {
    const k = this.keyOf(key, "dict key");
    const found = dict.entries.get(k);
    if (found) found[1] = value;
    else {
      dict.entries.set(k, [key, value]);
      this.checkSize(dict.entries.size);
    }
    if (record) this.entryWritten(dict, found ? found[0] : key, value);
  }

  // ---------------------------------------------------------------- sets

  /** Returns whether the value was not in the set yet. */
  setAdd(set: PySet, value: Value): boolean {
    const key = this.keyOf(value, "set element");
    if (set.values.has(key)) return false;
    set.values.set(key, value);
    this.checkSize(set.values.size);
    const hash = set.table && this.hash(value);
    if (hash === null) set.table = null;
    else set.table!.add(key, hash);
    return true;
  }

  setDelete(set: PySet, value: Value): boolean {
    const key = this.keyOf(value, "set element");
    if (!set.values.delete(key)) return false;
    set.table?.delete(key, this.hash(value)!);
    return true;
  }

  /** Adds all elements of another set the way CPython does, which affects the order. */
  merge(set: PySet, from: PySet): void {
    this.tick(from.values.size);
    const copied = set.table && from.table && (set.table.reserve(from.values.size), from.table.copyInto(set.table));
    if (copied) for (const [k, v] of from.values) set.values.set(k, v);
    else for (const v of this.inOrder(from)) this.setAdd(set, v);
    if (set.table && from.table?.loose) set.table.loose = true;
  }

  toSet(source: Value, frozen = false): PySet {
    const set = new PySet(frozen);
    this.addAll(set, source);
    return set;
  }

  addAll(set: PySet, source: Value): void {
    if (source instanceof PySet) return this.merge(set, source);
    if (source instanceof Dict) set.table?.reserve(source.entries.size);
    for (const v of this.iterate(source, true)) this.setAdd(set, v);
  }

  removeAll(set: PySet, source: Value): void {
    for (const v of this.iterate(source, true)) this.setDelete(set, v);
    set.table?.compact();
  }

  private inOrder(set: PySet): Value[] {
    return set.table ? set.table.keys().map((k) => set.values.get(k)!) : [...set.values.values()];
  }

  /** The elements in the order a program sees. */
  ordered(set: PySet): Value[] {
    if ((!set.table || set.table.loose) && set.values.size > 1) this.leaveOpen();
    this.tick(set.values.size >> 2);
    return this.inOrder(set);
  }

  /** Combines two sets with `&`, `|`, `-` or `^`. */
  combine(operator: string, a: PySet, b: PySet): PySet {
    const out = new PySet(a.frozen);
    this.tick(a.values.size + b.values.size);
    const has = (set: PySet, v: Value) => set.values.has(this.keyOf(v));
    if (operator === "|") {
      this.merge(out, a);
      this.merge(out, b);
    } else if (operator === "&") {
      const [small, large] = b.values.size > a.values.size ? [a, b] : [b, a];
      for (const v of this.inOrder(small)) if (has(large, v)) this.setAdd(out, v);
    } else if (operator === "-") {
      if (a.values.size >> 2 > b.values.size) {
        this.merge(out, a);
        this.removeAll(out, b);
      } else for (const v of this.inOrder(a)) if (!has(b, v)) this.setAdd(out, v);
    } else {
      this.merge(out, b);
      for (const v of this.inOrder(a)) if (!this.setDelete(out, v)) this.setAdd(out, v);
    }
    return out;
  }

  /** Gives a set the content of another one, for `|=` and the update methods. */
  replaceSet(set: PySet, by: PySet): void {
    set.values = by.values;
    set.table = by.table;
    this.mutated(set);
  }

  viewed(view: View): Value[] {
    const entries = [...view.dict.entries.values()];
    this.tick(entries.length >> 2);
    if (view.type === "dict_items") return entries.map((e) => new Tuple([...e]));
    return entries.map(([k, v]) => (view.type === "dict_keys" ? k : v));
  }

  mostCommon(counter: Dict): [Value, Value][] {
    const entries = [...counter.entries.values()];
    const ranked = this.sorted(entries.map((_, i) => BigInt(i)), (i) => entries[Number(i)][1], true);
    return ranked.map((i) => entries[Number(i)]);
  }

  // ----------------------------------------------------- hashes and keys

  /** `use` names what the key is for in the error of an unhashable value. */
  keyOf(v: Value, use?: "dict key" | "set element"): Key {
    const key = this.findKey(v);
    if (!(key instanceof Unhashable)) return key;
    const reason = `unhashable type: '${key.type}'`;
    return this.fail("TypeError", use ? `cannot use '${this.typeOf(v).name}' as a ${use} (${reason})` : reason);
  }

  private findKey(v: Value): Key | Unhashable {
    if (v === null) return null;
    if (typeof v === "string") return v.startsWith("\0") ? `\0s${v}` : v;
    if (typeof v === "boolean") return Number(v);
    if (typeof v === "bigint") return bitLength(v) <= 53 ? Number(v) : v;
    if (typeof v === "number") return Number.isInteger(v) && !Number.isSafeInteger(v) ? BigInt(v) : v;
    if (v instanceof Tuple) {
      const codes = this.codes(v.items);
      return codes instanceof Unhashable ? codes : `\0(${codes.join("")}`;
    }
    if (v instanceof PySet && v.frozen) return `\0{${(this.codes([...v.values.values()]) as string[]).sort().join("")}`;
    if (v instanceof Inst && !(v instanceof Exc)) {
      const hash = this.special(v, "__hash__");
      if (hash) return this.sameHashed(v, hash);
      if (!this.special(v, "__eq__")) return v;
    } else if (!(v instanceof List || v instanceof Dict || v instanceof PySet || v instanceof Deque)) return v;
    return new Unhashable(this.typeOf(v).name);
  }

  private codes(items: Value[]): string[] | Unhashable {
    let size = 0;
    const codes: string[] = [];
    for (const item of items) {
      this.tick();
      const key = this.findKey(item);
      if (key instanceof Unhashable) return key;
      const code =
        typeof key === "string"
          ? `s${key.length}:${key}`
          : key instanceof Obj
            ? `o${this.serial(key)};`
            : `${key === 0 ? 0 : key};`;
      this.checkText((size += code.length));
      codes.push(code);
    }
    return codes;
  }

  private sameHashed(v: Inst, method: Value): Inst {
    const hash = this.call(method, []);
    if (!isInt(hash)) return this.fail("TypeError", "__hash__ method should return an integer");
    const known = this.hashed.get(BigInt(hash)) ?? [];
    const same = known.find((other) => this.equals(other, v));
    if (same) return same;
    this.hashed.set(BigInt(hash), [...known, v]);
    return v;
  }

  /** The hash of CPython, or null when it differs between runs. */
  hash(v: Value): bigint | null {
    if (v === null) return 0xfca86420n;
    if (isInt(v)) return hashInt(BigInt(v));
    if (typeof v === "number") return hashFloat(v);
    if (typeof v === "string") return v === "" ? 0n : null;
    if (v instanceof Tuple) {
      const hashes = v.items.map((i) => this.hash(i));
      return hashes.every((h) => h !== null) ? hashTuple(hashes) : null;
    }
    const own = v instanceof Inst && this.special(v, "__hash__");
    return own ? this.hash(this.call(own, [])) : null;
  }

  /** Tells apart all values a learner could tell apart, but not the order of a dict or set. */
  private exactKey(v: Value, seen: Obj[] = []): string {
    this.tick();
    if (!(v instanceof Obj)) return v === 0 ? "0.0" : repr(this, v);
    if (seen.includes(v)) return "...";
    let size = 0;
    const inner = (value: Value) => {
      const text = this.exactKey(value, [...seen, v]);
      this.checkText((size += text.length));
      return text;
    };
    if (v instanceof List) return `[${v.items.map(inner).join()}]`;
    if (v instanceof Tuple) return `(${v.items.map(inner).join()})`;
    if (v instanceof Deque) return `deque[${v.items.map(inner).join()}]`;
    if (v instanceof PySet) return `{${[...v.values.values()].map(inner).sort().join()}}`;
    const pairs = (entries: Iterable<[Value, Value]>) =>
      Array.from(entries, ([k, value]) => `${inner(k)}:${inner(value)}`).sort().join();
    if (v instanceof Dict) return `dict{${pairs(v.entries.values())}}`;
    if (v instanceof Exc) return `${v.cls.name}(${v.args.map(inner).join()})`;
    if (v instanceof Inst) return `object ${v.cls.name}{${pairs(v.attrs)}}`;
    return repr(this, v);
  }

  // ---------------------------------------------------------- comparison

  truthy(v: Value): boolean {
    if (!(v instanceof Obj)) return Boolean(v);
    if (v instanceof List || v instanceof Tuple || v instanceof Deque) return v.items.length > 0;
    if (v instanceof Dict) return v.entries.size > 0;
    if (v instanceof PySet) return v.values.size > 0;
    if (v instanceof Range) return v.length > 0n;
    if (v instanceof View) return v.dict.entries.size > 0;
    if (!(v instanceof Inst)) return true;
    const own = this.special(v, "__bool__");
    if (own) return this.truthy(this.call(own, []));
    return this.special(v, "__len__") ? this.length(v) > 0n : true;
  }

  length(v: Value): bigint {
    if (typeof v === "string") return BigInt(this.size(v));
    if (v instanceof List || v instanceof Tuple || v instanceof Deque) return BigInt(v.items.length);
    if (v instanceof Dict) return BigInt(v.entries.size);
    if (v instanceof PySet) return BigInt(v.values.size);
    if (v instanceof Range) return v.length;
    if (v instanceof View) return BigInt(v.dict.entries.size);
    const own = v instanceof Inst && this.special(v, "__len__");
    if (!own) return this.fail("TypeError", `object of type '${this.typeOf(v).name}' has no len()`);
    const size = this.call(own, []);
    if (!isInt(size))
      return this.fail("TypeError", `'${this.typeOf(size).name}' object cannot be interpreted as an integer`);
    if (BigInt(size) < 0n) this.fail("ValueError", "__len__() should return >= 0");
    return BigInt(size);
  }

  equals(a: Value, b: Value): boolean {
    this.tick();
    if (isNumber(a) && isNumber(b)) return a == b;
    if (a === b) return true;
    if (!(a instanceof Obj || b instanceof Obj)) return false;
    const same = (x: Value[], y: Value[]) =>
      x.length === y.length && x.every((v, i) => (v instanceof Obj && v === y[i]) || this.equals(v, y[i]));
    if (a instanceof List && b instanceof List) return same(a.items, b.items);
    if (a instanceof Tuple && b instanceof Tuple) return same(a.items, b.items);
    if (a instanceof Deque && b instanceof Deque) return same(a.items, b.items);
    if (a instanceof PySet && b instanceof PySet)
      return a.values.size === b.values.size && [...a.values.keys()].every((k) => b.values.has(k));
    if (a instanceof Dict && b instanceof Dict)
      return (
        a.entries.size === b.entries.size &&
        [...a.entries].every(([k, [, v]]) => {
          const other = b.entries.get(k);
          return other !== undefined && this.equals(v, other[1]);
        })
      );
    if (a instanceof Range && b instanceof Range)
      return a.length === b.length && (!a.length || (a.start === b.start && (a.length === 1n || a.step === b.step)));
    if (a instanceof View && b instanceof View && a.type !== "dict_values")
      return this.equals(this.toSet(a), this.toSet(b));
    for (const [x, y] of [[a, b], [b, a]]) {
      const own = x instanceof Inst && this.special(x, "__eq__");
      if (!own) continue;
      const result = this.call(own, [y]);
      if (result !== notImplemented) return this.truthy(result);
    }
    return false;
  }

  less(a: Value, b: Value): boolean {
    return this.truthy(this.order("<", a, b));
  }

  greater(a: Value, b: Value): boolean {
    return this.truthy(this.order(">", a, b));
  }

  private order(operator: string, a: Value, b: Value): Value {
    this.tick();
    const decide = (x: number | bigint | string, y: number | bigint | string) => {
      if (operator === "<") return x < y;
      if (operator === "<=") return x <= y;
      return operator === ">" ? x > y : x >= y;
    };
    if (typeof a === "bigint" && typeof b === "bigint") return decide(a, b);
    if (isNumber(a) && isNumber(b))
      return decide(typeof a === "boolean" ? Number(a) : a, typeof b === "boolean" ? Number(b) : b);
    if (typeof a === "string" && typeof b === "string") return decide(a, b);
    if ((a instanceof List && b instanceof List) || (a instanceof Tuple && b instanceof Tuple) || (a instanceof Deque && b instanceof Deque)) {
      const [x, y] = [a.items, b.items];
      const at = x.findIndex((v, i) => i >= y.length || !this.equals(v, y[i]));
      return at < 0 || at >= y.length ? decide(x.length, y.length) : this.order(operator, x[at], y[at]);
    }
    if (a instanceof PySet && b instanceof PySet) {
      const [small, large] = operator.startsWith("<") ? [a, b] : [b, a];
      const inside = [...small.values.keys()].every((k) => large.values.has(k));
      return inside && (operator.length > 1 || small.values.size < large.values.size);
    }
    if (a instanceof Ranked && b instanceof Ranked)
      return this.order(operator, this.call(a.compare, [a.value, b.value]), 0n);
    const [own, reflected] = orderMethods[operator];
    for (const [x, y, name] of [[a, b, own], [b, a, reflected]] as const) {
      const method = x instanceof Inst && this.special(x, name);
      if (!method) continue;
      const result = this.call(method, [y]);
      if (result !== notImplemented) return result;
    }
    return this.fail(
      "TypeError",
      `'${operator}' not supported between instances of '${this.typeOf(a).name}' and '${this.typeOf(b).name}'`,
    );
  }

  private compare(operator: string, a: Value, b: Value): Value {
    switch (operator) {
      case "==":
        return this.equals(a, b);
      case "!=": {
        const own = a instanceof Inst && this.special(a, "__ne__");
        return own ? this.call(own, [b]) : !this.equals(a, b);
      }
      case "is":
        return this.same(a, b);
      case "is not":
        return !this.same(a, b);
      case "in":
        return this.contains(b, a);
      case "not in":
        return !this.contains(b, a);
      default:
        return this.order(operator, a, b);
    }
  }

  private same(a: Value, b: Value): boolean {
    if (a !== b) return false;
    // Whether equal numbers and texts are one object is up to CPython, except for small ints.
    if (typeof a === "number" || typeof a === "string" || (typeof a === "bigint" && (a < -5n || a > 256n))) this.leaveOpen();
    return true;
  }

  contains(o: Value, v: Value): boolean {
    if (typeof o === "string") {
      if (typeof v !== "string")
        return this.fail("TypeError", `'in <string>' requires string as left operand, not ${this.typeOf(v).name}`);
      this.tick(o.length >> 4);
      return o.includes(v);
    }
    if (o instanceof Dict) return o.entries.has(this.keyOf(v, "dict key"));
    if (o instanceof PySet) return o.values.has(this.keyOf(v instanceof PySet ? this.toSet(v, true) : v, "set element"));
    if (o instanceof View && o.type === "dict_keys") return o.dict.entries.has(this.keyOf(v, "dict key"));
    if (o instanceof Range && isInt(v)) {
      const offset = BigInt(v) - o.start;
      return offset % o.step === 0n && offset / o.step >= 0n && offset / o.step < o.length;
    }
    const own = o instanceof Inst && this.special(o, "__contains__");
    if (own) return this.truthy(this.call(own, [v]));
    if (!this.isIterable(o))
      return this.fail("TypeError", `argument of type '${this.typeOf(o).name}' is not a container or iterable`);
    for (const item of this.iterate(o)) if ((item instanceof Obj && item === v) || this.equals(item, v)) return true;
    return false;
  }

  /** A stable merge sort that only asks "is this less than that", like Python. */
  sorted(items: Value[], key: ((v: Value) => Value) | null, reverse: boolean): Value[] {
    let list = items.map((value) => ({ value, key: key ? key(value) : value }));
    if (reverse) list.reverse();
    let spare = list.slice();
    for (let width = 1; width < list.length; width *= 2) {
      for (let start = 0; start < list.length; start += 2 * width) {
        const middle = Math.min(start + width, list.length);
        const end = Math.min(start + 2 * width, list.length);
        for (let i = start, l = start, r = middle; i < end; i++)
          spare[i] = r >= end || (l < middle && !this.less(list[r].key, list[l].key)) ? list[l++] : list[r++];
      }
      [list, spare] = [spare, list];
    }
    if (reverse) list.reverse();
    return list.map((e) => e.value);
  }

  // ---------------------------------------------------------- arithmetic

  /** Checks a computed int against the limits. */
  sized(n: bigint): bigint {
    const bits = bitLength(n);
    if (bits > MAX_BITS) this.tooLarge();
    if (bits > 64) this.tick(bits >> 6);
    return n;
  }

  private tooLarge(): never {
    return limit("integer", `Integers are limited to ${MAX_BITS} bits`, this.at);
  }

  private product(a: bigint, b: bigint): bigint {
    const [x, y] = [bitLength(a), bitLength(b)];
    if (x + y > MAX_BITS + 128) this.tooLarge();
    if (x + y > 2000) this.tick((x * y) / 2 ** 20);
    return this.sized(a * b);
  }

  /** The digits of an int, up to the length Python itself allows. */
  digits(n: bigint): string {
    this.tick(bitLength(n) >> 6);
    const text = bitLength(n) > MAX_DIGITS * 4 ? "" : n.toString();
    if (!text || text.length > MAX_DIGITS + (n < 0n ? 1 : 0))
      this.fail("ValueError", `Exceeds the limit (${MAX_DIGITS} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);
    return text;
  }

  private shortDigits(n: bigint): string {
    if (bitLength(n) > MAX_DIGITS * 4) return "...";
    const text = n.toString();
    return text.length > 60 ? `${text.slice(0, 20)}...${text.slice(-20)}` : text;
  }

  toFloat(v: Value): number {
    if (typeof v === "number") return v;
    if (!isInt(v)) return this.fail("TypeError", `must be real number, not ${this.typeOf(v).name}`);
    const x = Number(v);
    if (!Number.isFinite(x)) this.fail("OverflowError", "int too large to convert to float");
    return x;
  }

  toInt(v: Value): bigint {
    if (isInt(v)) return BigInt(v);
    return this.fail("TypeError", `'${this.typeOf(v).name}' object cannot be interpreted as an integer`);
  }

  truncate(v: Value): bigint {
    if (typeof v !== "number") return this.toInt(v);
    if (Number.isNaN(v)) this.fail("ValueError", "cannot convert float NaN to integer");
    if (!Number.isFinite(v)) this.fail("OverflowError", "cannot convert float infinity to integer");
    return BigInt(Math.trunc(v));
  }

  private unary(operator: string, v: Value): Value {
    if (operator === "not") return !this.truthy(v);
    if (isInt(v)) return this.sized(operator === "-" ? -BigInt(v) : operator === "~" ? ~BigInt(v) : BigInt(v));
    if (typeof v === "number" && operator !== "~") return operator === "-" ? -v : v;
    if (operator === "+" && v instanceof Dict && v.type === "Counter") return this.counters("+", v, new Dict());
    const name = { "-": "__neg__", "+": "__pos__", "~": "__invert__" }[operator]!;
    const own = v instanceof Inst && this.special(v, name);
    if (own) return this.call(own, []);
    return this.fail("TypeError", `bad operand type for unary ${operator}: '${this.typeOf(v).name}'`);
  }

  binary(operator: string, a: Value, b: Value): Value {
    if (typeof a === "bigint" && typeof b === "bigint") return this.integers(operator, a, b);
    if (isNumber(a) && isNumber(b)) {
      if (typeof a === "boolean" && typeof b === "boolean" && "&|^".includes(operator))
        return operator === "&" ? a && b : operator === "|" ? a || b : a !== b;
      if (isInt(a) && isInt(b)) return this.integers(operator, BigInt(a), BigInt(b));
      if (!["&", "|", "^", "<<", ">>"].includes(operator)) return this.floats(operator, this.toFloat(a), this.toFloat(b));
    }
    const result = this.collections(operator, a, b);
    if (result !== undefined) return result;
    const name = operatorMethods[operator];
    for (const [x, y, method] of [[a, b, `__${name}__`], [b, a, `__r${name}__`]] as const) {
      const own = x instanceof Inst && this.special(x, method);
      if (!own) continue;
      const value = this.call(own, [y]);
      if (value !== notImplemented) return value;
    }
    return this.badOperands(operator, a, b);
  }

  private badOperands(operator: string, a: Value, b: Value, shown = operator): never {
    const [x, y] = [this.typeOf(a).name, this.typeOf(b).name];
    if (operator === "+" && (typeof a === "string" || a instanceof List || a instanceof Tuple) && shown === "+")
      this.fail("TypeError", `can only concatenate ${x} (not "${y}") to ${x}`);
    if (operator === "*")
      for (const [sequence, other] of [[a, y], [b, x]])
        if (typeof sequence === "string" || sequence instanceof List || sequence instanceof Tuple)
          this.fail("TypeError", `can't multiply sequence by non-int of type '${other}'`);
    return this.fail("TypeError", `unsupported operand type(s) for ${shown === "**" ? "** or pow()" : shown}: '${x}' and '${y}'`);
  }

  private integers(operator: string, a: bigint, b: bigint): Value {
    switch (operator) {
      case "+":
        return this.sized(a + b);
      case "-":
        return this.sized(a - b);
      case "*":
        return this.product(a, b);
      case "/": {
        if (!b) return this.fail("ZeroDivisionError", "division by zero");
        const x = trueDivide(a, b);
        return Number.isFinite(x) ? x : this.fail("OverflowError", "integer division result too large for a float");
      }
      case "//":
      case "%":
        if (!b) return this.fail("ZeroDivisionError", "division by zero");
        this.tick((bitLength(a) * bitLength(b)) / 2 ** 20);
        return this.sized(operator === "%" ? floorModulo(a, b) : floorDivide(a, b));
      case "**":
        if (b < 0n) return this.floats("**", this.toFloat(a), this.toFloat(b));
        return this.power(a, b);
      case "&":
        return this.sized(a & b);
      case "|":
        return this.sized(a | b);
      case "^":
        return this.sized(a ^ b);
      case "<<":
      case ">>":
        if (b < 0n) return this.fail("ValueError", "negative shift count");
        if (operator === ">>") return b > MAX_BITS ? (a < 0n ? -1n : 0n) : this.sized(a >> b);
        if (a && b > MAX_BITS) this.tooLarge();
        return a ? this.sized(a << b) : 0n;
      default:
        return unsupported(operator, this.at);
    }
  }

  power(a: bigint, b: bigint): bigint {
    if (a === 0n || a === 1n) return b ? a : 1n;
    if (a === -1n) return b % 2n ? -1n : 1n;
    const bits = (exactBits(a) - 1) * Number(b);
    if (bits > MAX_BITS) this.tooLarge();
    this.tick(bits >> 6);
    return this.sized(a ** b);
  }

  private floats(operator: string, a: number, b: number): number {
    if (!b && ["/", "//", "%"].includes(operator)) this.fail("ZeroDivisionError", "division by zero");
    switch (operator) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return a / b;
      case "//":
        return floatDivmod(a, b)[0];
      case "%":
        return floatDivmod(a, b)[1];
      default: {
        if (!a && b < 0) this.fail("ZeroDivisionError", "zero to a negative power");
        if (a === 1 || !b) return 1;
        if (a === -1 && !Number.isFinite(b) && !Number.isNaN(b)) return 1;
        if (a < 0 && Number.isFinite(a) && Number.isFinite(b) && !Number.isInteger(b)) unsupported("complex numbers", this.at);
        const x = power(a, b);
        if (!Number.isFinite(x) && Number.isFinite(a) && Number.isFinite(b)) this.fail("OverflowError", "(34, 'Result too large')");
        return x;
      }
    }
  }

  private repeated<T>(items: T[], times: Value): T[] {
    const n = Math.max(0, Number(times as bigint));
    if (!n || !items.length) return [];
    this.checkSize(items.length * n);
    this.tick((items.length * n) >> 2);
    return Array.from({ length: items.length * n }, (_, i) => items[i % items.length]);
  }

  /** Operators on texts and collections; undefined when they do not apply. */
  private collections(operator: string, a: Value, b: Value): Value | undefined {
    if (operator === "%" && typeof a === "string") return formatPercent(this, a, b);
    if (operator === "+") {
      if (typeof a === "string" && typeof b === "string") {
        this.checkText(a.length + b.length);
        this.tick((a.length + b.length) >> 6);
        return a + b;
      }
      for (const Type of [List, Tuple])
        if (a instanceof Type && b instanceof Type) {
          this.checkSize(a.items.length + b.items.length);
          this.tick((a.items.length + b.items.length) >> 2);
          return new Type([...a.items, ...b.items]);
        }
      if (a instanceof Deque && b instanceof Deque) {
        const out = new Deque([...a.items], a.max);
        for (const v of b.items) this.push(out, v);
        return out;
      }
    }
    if (operator === "*") {
      const [sequence, times] = isInt(b) ? [a, b] : isInt(a) ? [b, a] : [null, null];
      if (typeof sequence === "string") {
        const n = Math.max(0, Number(times));
        if (!sequence) return "";
        this.checkText(sequence.length * n);
        this.tick((sequence.length * n) >> 6);
        return sequence.repeat(n);
      }
      if (sequence instanceof List) return new List(this.repeated(sequence.items, times));
      if (sequence instanceof Tuple) return new Tuple(this.repeated(sequence.items, times));
      if (sequence instanceof Deque) return new Deque(this.repeated(sequence.items, times), sequence.max);
    }
    if (a instanceof Dict && b instanceof Dict) {
      if (a.type === "Counter" && b.type === "Counter" && "+-&|".includes(operator)) return this.counters(operator, a, b);
      if (operator !== "|") return undefined;
      const out = new Dict(a.type, a.factory);
      for (const source of [a, b]) for (const [k, v] of source.entries.values()) this.dictSet(out, k, v, false);
      return out;
    }
    if ("-&|^".includes(operator)) {
      const [x, y] = [a, b].map((v) => (v instanceof View && v.type !== "dict_values" ? this.toSet(v) : v));
      if (x instanceof PySet && y instanceof PySet) return this.combine(operator, x, y);
    }
    // A type hint such as `int | None`.
    const isType = (v: Value) => v instanceof Cls || v instanceof Hint;
    if (operator === "|" && (isType(a) || isType(b)) && [a, b].every((v) => v === null || isType(v))) return new Hint("union");
    return undefined;
  }

  private counters(operator: string, a: Dict, b: Dict): Dict {
    const out = new Dict("Counter");
    const count = (c: Dict, key: Key) => c.entries.get(key)?.[1] ?? 0n;
    for (const [key, [k]] of [...a.entries, ...[...b.entries].filter(([key]) => !a.entries.has(key))]) {
      const [x, y] = [count(a, key), count(b, key)];
      const n =
        operator === "+" || operator === "-"
          ? this.binary(operator, x, y)
          : this.less(x, y) === (operator === "|")
            ? y
            : x;
      if (this.less(0n, n)) this.dictSet(out, k, n, false);
    }
    return out;
  }

  private augmented(operator: string, a: Value, b: Value): Value {
    if (a instanceof List && operator === "+") {
      this.extend(a, b);
      return a;
    }
    if (a instanceof List && operator === "*" && isInt(b)) {
      a.items = this.repeated(a.items, b);
      this.mutated(a);
      return a;
    }
    if (a instanceof Deque && operator === "+") {
      for (const v of this.collect(b)) this.push(a, v);
      this.mutated(a);
      return a;
    }
    if (a instanceof PySet && !a.frozen && b instanceof PySet && "-&|^".includes(operator)) {
      this.updateSet(operator, a, b);
      return a;
    }
    if (a instanceof Dict && a.type !== "Counter" && b instanceof Dict && operator === "|") {
      for (const [k, v] of b.entries.values()) this.dictSet(a, k, v);
      return a;
    }
    const own = a instanceof Inst && this.special(a, `__i${operatorMethods[operator]}__`);
    if (own) return this.call(own, [b]);
    const isPlain = isNumber(a) && isNumber(b);
    if (!isPlain && !(a instanceof Inst || b instanceof Inst)) {
      const result = this.collections(operator, a, b);
      return result === undefined ? this.badOperands(operator, a, b, typeof a === "string" || a instanceof Tuple ? operator : `${operator}=`) : result;
    }
    return this.binary(operator, a, b);
  }

  updateSet(operator: string, set: PySet, other: PySet): void {
    if (operator === "|") {
      this.merge(set, other);
      this.mutated(set);
    } else if (operator === "-" && set !== other) {
      this.removeAll(set, other);
      this.mutated(set);
    } else if (operator === "^" && set !== other) {
      for (const v of this.inOrder(other)) if (!this.setDelete(set, v)) this.setAdd(set, v);
      this.mutated(set);
    } else this.replaceSet(set, this.combine(operator, set, other));
  }

  extend(list: List, values: Value): void {
    if (!this.isIterable(values)) this.fail("TypeError", `'${this.typeOf(values).name}' object is not iterable`);
    // Collected first, because a list can extend itself.
    for (const v of this.collect(values)) this.checkSize(list.items.push(v));
    this.mutated(list);
  }

  /** Adds to the right of a deque, which drops from the left when it is full. */
  push(deque: Deque, value: Value): void {
    if (deque.max === 0) return;
    if (deque.items.length === deque.max) deque.items.shift();
    this.checkSize(deque.items.push(value));
  }

  // --------------------------------------------------------------- texts

  /** Python counts characters, not UTF-16 units. A plain text is its own list of characters. */
  characters(s: string): string | string[] {
    let units = this.wide.get(s);
    if (units === undefined) {
      units = /[\ud800-\udfff]/.test(s) ? [...s] : null;
      if (s.length < 50) return units ?? s;
      // Only long texts are worth remembering, and only a few of them fit.
      if (this.wide.size >= 10) this.wide.clear();
      this.wide.set(s, units);
    }
    return units ?? s;
  }

  size(s: string): number {
    return this.characters(s).length;
  }

  character(code: bigint): string {
    if (code < 0n || code > 0x10ffffn) this.fail("ValueError", "chr() arg not in range(0x110000)");
    return String.fromCodePoint(Number(code));
  }

  // ----------------------------------------------------------- iteration

  isIterable(v: Value): boolean {
    if (v instanceof Inst) return this.special(v, "__iter__") !== undefined || this.special(v, "__getitem__") !== undefined;
    return (
      typeof v === "string" ||
      v instanceof List ||
      v instanceof Tuple ||
      v instanceof Dict ||
      v instanceof PySet ||
      v instanceof Deque ||
      v instanceof Range ||
      v instanceof View ||
      v instanceof Iter
    );
  }

  /** `quiet` is for uses where the order cannot be seen, such as `sorted(set)`. */
  iterate(v: Value, quiet = false): Generator<Value> {
    if (!this.isIterable(v)) return this.fail("TypeError", `'${this.typeOf(v).name}' object is not iterable`);
    return this.walk(v, quiet);
  }

  private *walk(v: Value, quiet: boolean): Generator<Value> {
    if (v instanceof List || v instanceof Tuple || typeof v === "string") {
      const units = typeof v === "string" ? this.characters(v) : null;
      // A list may change while it is walked.
      for (let i = 0; i < (units ?? (v as List).items).length; i++) {
        this.tick();
        yield (units ?? (v as List).items)[i];
      }
    } else if (v instanceof Range)
      for (let i = 0n, at = v.start; i < v.length; i++, at += v.step) {
        this.tick();
        yield at;
      }
    else if (v instanceof Iter)
      for (;;) {
        this.tick();
        const next = v.next(this);
        if (next === undefined) return;
        yield next;
      }
    else if (v instanceof Inst) yield* this.walkInstance(v);
    else {
      const size = () => (v instanceof Deque ? v.items.length : v instanceof PySet ? v.values.size : (v as Dict).entries.size);
      const before = v instanceof View ? v.dict.entries.size : size();
      const values =
        v instanceof PySet
          ? quiet
            ? this.inOrder(v)
            : this.ordered(v)
          : v instanceof Deque
            ? [...v.items]
            : this.viewed(v instanceof View ? v : new View(v as Dict, "dict_keys"));
      for (const value of values) {
        this.tick();
        yield value;
        if ((v instanceof View ? v.dict.entries.size : size()) === before) continue;
        this.fail(
          "RuntimeError",
          v instanceof Deque
            ? "deque mutated during iteration"
            : `${v instanceof PySet ? "Set" : "dictionary"} changed size during iteration`,
        );
      }
    }
  }

  private *walkInstance(o: Inst): Generator<Value> {
    const own = this.special(o, "__iter__");
    if (own) {
      const iterator = this.call(own, []);
      if (!(iterator instanceof Inst)) {
        if (!(iterator instanceof Iter))
          this.fail("TypeError", `iter() returned non-iterator of type '${this.typeOf(iterator).name}'`);
        return yield* this.walk(iterator, false);
      }
      for (;;) {
        this.tick();
        const next = this.next(iterator);
        if (next === undefined) return;
        yield next;
      }
    }
    for (let i = 0n; ; i++) {
      this.tick();
      let value: Value;
      try {
        value = this.getItem(o, i);
      } catch (e) {
        if (e instanceof Throw && e.value.cls.extends(exceptions.IndexError)) return;
        throw e;
      }
      yield value;
    }
  }

  /** The next value of an iterator, or undefined at its end. */
  next(iterator: Value): Value | undefined {
    if (iterator instanceof Iter) return iterator.next(this);
    const own = iterator instanceof Inst && this.special(iterator, "__next__");
    if (!own) return this.fail("TypeError", `'${this.typeOf(iterator).name}' object is not an iterator`);
    try {
      return this.call(own, []);
    } catch (e) {
      if (e instanceof Throw && e.value.cls.extends(exceptions.StopIteration)) return undefined;
      throw e;
    }
  }

  stopIteration(): never {
    return this.throw(new Exc(exceptions.StopIteration, []));
  }

  collect(v: Value, quiet = false): Value[] {
    const out: Value[] = [];
    for (const item of this.iterate(v, quiet)) this.checkSize(out.push(item));
    return out;
  }
}
