import type * as t from "@babel/types";
import {
  arrayMethods,
  booleanMethods,
  errorClasses,
  functionMethods,
  globals,
  iteratorMethods,
  mapMethods,
  numberMethods,
  objectMethods,
  setMethods,
  stringMethods,
  unavailable,
} from "./builtins";
import { EngineError, isHostOverflow, limit, type RunError, unsupported } from "./errors";
import { inspect } from "./inspect";
import { children, isTypeOnly, parseProgram } from "./parse";
import type {
  BindingKind,
  Change,
  HeapObject,
  ScopeKind,
  Snap,
  Step,
  StepKind,
  Trace,
} from "./trace";
import {
  Arr,
  type Callable,
  Cls,
  ErrObj,
  errorName,
  errorText,
  findInClass,
  Fn,
  type FunctionNode,
  IterObj,
  isCallable,
  isSubclass,
  MapObj,
  Native,
  Obj,
  type Primitive,
  SetObj,
  type Value,
} from "./values";

export const defaultLimits = {
  /** Characters of source code. */
  code: 20_000,
  /** Evaluated nodes plus the elements built-in methods touch. */
  operations: 1_000_000,
  /** Nested calls. */
  depth: 400,
  /** Recorded steps. Beyond it the program runs on without recording. */
  steps: 10_000,
  /** Recorded changes, for the same purpose. */
  changes: 500_000,
  outputLines: 1_000,
  /** Characters in one string, or in the whole output. */
  text: 100_000,
  /** Elements in one array, map or set. */
  items: 10_000,
  milliseconds: 2_000,
};

export type Limits = typeof defaultLimits;

export interface RunOptions {
  limits?: Partial<Limits>;
  /** False runs the program for its output only, which is faster. */
  trace?: boolean;
}

interface Binding {
  id: number;
  kind: BindingKind;
  value: Value;
  /** False inside the temporal dead zone. */
  ready: boolean;
}

/** What `this` and `super` mean inside a function that is not an arrow. */
interface Context {
  self: Value;
  home: Cls | null;
  /** Set while a derived constructor has not called super() yet. */
  callSuper?: (args: Value[]) => void;
}

export class Scope {
  vars = new Map<string, Binding>();
  /** A closure was created inside, so the scope outlives its block. */
  captured = false;
  constructor(
    readonly id: number,
    readonly parent: Scope | null,
    readonly context: Context | null = null,
  ) {}
}

/** A value thrown by the learner's program. */
class Throw {
  constructor(
    readonly value: Value,
    readonly node: t.Node | null,
  ) {}
}

type Completion =
  | null
  | { type: "break" | "continue"; label?: string }
  | { type: "return"; value: Value };

/** Built-in methods whose cost does not depend on the size of their data. */
const constantTime = new Set(
  "push pop at charAt charCodeAt codePointAt get set has add delete".split(" "),
);

const SHORT = Symbol("optional chain stopped");

const isFunctionNode = (n: t.Node) =>
  n.type === "FunctionDeclaration" ||
  n.type === "FunctionExpression" ||
  n.type === "ArrowFunctionExpression" ||
  n.type === "ObjectMethod" ||
  n.type === "ClassMethod";

/** Removes casts, which do nothing at run time. */
function uncast(node: t.Node): t.Node {
  while (
    node.type === "TSAsExpression" ||
    node.type === "TSNonNullExpression" ||
    node.type === "TSSatisfiesExpression" ||
    node.type === "TSTypeAssertion"
  )
    node = node.expression;
  return node;
}

function patternNames(node: t.Node | null): string[] {
  switch (node?.type) {
    case "Identifier":
      return [node.name];
    case "AssignmentPattern":
      return patternNames(node.left);
    case "RestElement":
      return patternNames(node.argument);
    case "ArrayPattern":
      return node.elements.flatMap(patternNames);
    case "ObjectPattern":
      return node.properties.flatMap((p) =>
        patternNames(p.type === "RestElement" ? p : p.value),
      );
    default:
      return [];
  }
}

const declaresLexical = (s: t.Statement) =>
  !isTypeOnly(s) &&
  ((s.type === "VariableDeclaration" && s.kind !== "var") ||
    s.type === "FunctionDeclaration" ||
    s.type === "ClassDeclaration");

export class Interpreter {
  private readonly limits: Limits;
  private readonly started = Date.now();
  private operations = 0;
  private seed = 0x2f6e2b1;

  private scope = new Scope(1, null, { self: undefined, home: null });
  private scopeSerial = 1;
  private bindingSerial = 0;
  private objectSerial = 0;
  private frameSerial = 0;
  private frame = 0;
  private depth = 0;
  /** Where errors raised by built-ins are reported. */
  private at: t.Node | null = null;
  private varNames = new WeakMap<t.Node, string[]>();

  private recording: boolean;
  private truncated = false;
  private changeCount = 0;
  private pending: Change[] = [];
  private unrecorded: Obj[] = [];
  private didMutate = false;
  private readonly steps: Step[] = [];
  private readonly output: string[] = [];
  private outputSize = 0;
  private readonly counts: Record<StepKind, number> = {
    declare: 0,
    assign: 0,
    mutate: 0,
    condition: 0,
    iterate: 0,
    call: 0,
    return: 0,
    output: 0,
    break: 0,
    continue: 0,
    throw: 0,
    catch: 0,
    end: 0,
  };

  constructor(
    private readonly code: string,
    options: RunOptions = {},
  ) {
    this.limits = { ...defaultLimits, ...options.limits };
    this.recording = options.trace ?? true;
  }

  run(): Trace {
    const error = this.execute();
    const { steps, truncated, output, counts } = this;
    return { steps, truncated, output, counts, ...(error && { error }) };
  }

  private execute(): RunError | undefined {
    try {
      const program = parseProgram(this.code, this.limits.code);
      this.change({ op: "enter", scope: 1, parent: null, kind: "global", name: "", frame: 0 });
      this.hoistVars(program);
      this.hoist(program.body);
      this.statements(program.body);
      this.step("end", program.body.at(-1) ?? program);
    } catch (e) {
      if (e instanceof EngineError) return e.toRunError();
      if (isHostOverflow(e)) return this.depthError().toRunError();
      if (!(e instanceof Throw)) throw e;
      const { value, node } = e;
      return {
        kind: "runtime",
        code: value instanceof ErrObj ? errorName(value) : "Uncaught",
        detail: value instanceof ErrObj ? value.message : undefined,
        message: value instanceof ErrObj ? errorText(value) : `Uncaught ${inspect(value)}`,
        line: node?.loc?.start.line,
        column: node?.loc?.start.column,
      };
    }
  }

  // -------------------------------------------------------------- limits

  tick(cost = 1): void {
    const before = this.operations;
    this.operations += cost;
    if (this.operations > this.limits.operations)
      limit("operations", "The program runs for too long. Check when its loop stops.", this.at);
    if (before >> 12 !== this.operations >> 12 && Date.now() - this.started > this.limits.milliseconds)
      limit("time", "The program takes too much time. Check when its loop stops.", this.at);
  }

  checkSize(size: number): void {
    if (size > this.limits.items)
      limit("items", `A collection is limited to ${this.limits.items} elements`, this.at);
  }

  checkText(length: number): void {
    if (length > this.limits.text)
      limit("text", `Text is limited to ${this.limits.text} characters`, this.at);
  }

  private depthError(): EngineError {
    return new EngineError(
      "limit",
      "depth",
      "Too many nested calls. Check the base case of the recursion.",
      undefined,
      this.at?.loc?.start.line,
      this.at?.loc?.start.column,
    );
  }

  /** Repeatable on purpose: the same program must always grade the same way. */
  random(): number {
    this.seed = (this.seed + 0x6d2b79f5) | 0;
    let x = Math.imul(this.seed ^ (this.seed >>> 15), 1 | this.seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  }

  // ----------------------------------------------------------- recording

  private change(c: Change): void {
    if (!this.recording) return;
    this.pending.push(c);
    this.changeCount++;
  }

  private step(kind: StepKind, node: t.Node, value?: Value, name?: string): void {
    this.counts[kind]++;
    this.didMutate = false;
    if (!this.recording) return;
    if (this.steps.length >= this.limits.steps || this.changeCount > this.limits.changes) {
      this.recording = false;
      this.truncated = true;
      this.pending = [];
      return;
    }
    const snap = this.snap(value);
    this.steps.push({
      kind,
      line: node.loc?.start.line ?? 1,
      start: node.start ?? 0,
      end: node.end ?? 0,
      frame: this.frame,
      scope: this.scope.id,
      ...(name !== undefined && { name }),
      ...(snap !== undefined && { value: snap }),
      changes: this.pending,
    });
    this.pending = [];
  }

  /** Also records every object that becomes visible through the value. */
  private snap(value: Value): Snap {
    if (!this.recording) return undefined;
    const snap = this.reference(value);
    for (let o = this.unrecorded.pop(); o; o = this.unrecorded.pop())
      this.change({ op: "heap", object: this.describe(o) });
    return snap;
  }

  private reference(value: Value): Snap {
    if (!(value instanceof Obj)) return value;
    if (value.builtin) return { native: value.builtin };
    if (!value.id) {
      value.id = ++this.objectSerial;
      this.unrecorded.push(value);
    }
    return { ref: value.id };
  }

  private describe(o: Obj): HeapObject {
    const { id } = o;
    const props = () =>
      Object.entries(o.props).map(([k, v]): [Snap, Snap] => [k, this.reference(v)]);
    const list = (values: Iterable<Value>) => {
      const out = Array.from(values, (v) => this.reference(v));
      this.changeCount += out.length;
      return out;
    };
    if (o instanceof Arr) return { id, kind: "array", items: list(o.items) };
    if (o instanceof SetObj) return { id, kind: "set", items: list(o.values) };
    if (o instanceof MapObj) {
      this.changeCount += o.entries.size;
      return {
        id,
        kind: "map",
        entries: [...o.entries].map(([k, v]) => [this.reference(k), this.reference(v)]),
      };
    }
    if (o instanceof Fn) return { id, kind: "function", name: o.name, scope: o.scope.id };
    if (o instanceof Cls) return { id, kind: "class", name: o.name, entries: props() };
    if (o instanceof IterObj) return { id, kind: "iterator" };
    if (o instanceof ErrObj)
      return { id, kind: "error", name: errorName(o), entries: [["message", o.message], ...props()] };
    return { id, kind: "object", ...(o.cls && { name: o.cls.name }), entries: props() };
  }

  mutated(o: Obj): void {
    this.didMutate = true;
    if (!o.id || !this.recording) return;
    const object = this.describe(o);
    this.snap(undefined);
    this.change({ op: "heap", object });
  }

  itemWritten(o: Arr | SetObj, index: number, value = (o as Arr).items?.[index]): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "item", id: o.id, index, value: this.snap(value) });
  }

  lengthChanged(o: Arr): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "length", id: o.id, length: o.items.length });
  }

  entryWritten(o: Obj, key: Value, value: Value): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "entry", id: o.id, key: this.snap(key), value: this.snap(value) });
  }

  print(text: string): void {
    this.outputSize += text.length;
    if (this.output.length >= this.limits.outputLines || this.outputSize > this.limits.text)
      limit("output", "The program prints too much. Check when its loop stops.", this.at);
    this.output.push(text);
    this.change({ op: "output", text });
    this.step("output", this.at!, text);
  }

  // -------------------------------------------------------------- errors

  fail(type: string, message: string, node: t.Node | null = this.at): never {
    const e = new ErrObj(errorClasses[type] ?? errorClasses.Error);
    e.message = message;
    if (node) this.step("throw", node, e);
    throw new Throw(e, node);
  }

  private text(node: t.Node): string {
    return this.code.slice(node.start ?? 0, node.end ?? 0);
  }

  // -------------------------------------------------------------- scopes

  private newScope(parent: Scope, context: Context | null = null): Scope {
    return new Scope(++this.scopeSerial, parent, context);
  }

  private inScope<T>(scope: Scope, kind: ScopeKind, name: string, body: () => T): T {
    const outer = this.scope;
    this.enter(scope, kind, name);
    try {
      return body();
    } finally {
      // The body may have replaced the scope with a fresh loop copy.
      this.exit(this.scope);
      this.scope = outer;
    }
  }

  private enter(scope: Scope, kind: ScopeKind, name: string): void {
    this.scope = scope;
    this.change({
      op: "enter",
      scope: scope.id,
      parent: scope.parent?.id ?? null,
      kind,
      name,
      frame: this.frame,
    });
  }

  private exit(scope: Scope): void {
    this.change({ op: "exit", scope: scope.id, keep: scope.captured });
  }

  private reserve(name: string, kind: BindingKind): void {
    this.scope.vars.set(name, { id: ++this.bindingSerial, kind, value: undefined, ready: false });
  }

  private initialize(name: string, value: Value, kind: BindingKind = "let"): void {
    if (!this.scope.vars.has(name)) this.reserve(name, kind);
    const binding = this.scope.vars.get(name)!;
    const wasReady = binding.ready;
    binding.value = value;
    binding.ready = true;
    const { id } = binding;
    if (wasReady) this.change({ op: "set", id, value: this.snap(value) });
    else
      this.change({
        op: "bind",
        scope: this.scope.id,
        id,
        name,
        kind: binding.kind,
        value: this.snap(value),
      });
  }

  private find(name: string, node: t.Node): Binding | undefined {
    for (let s: Scope | null = this.scope; s; s = s.parent) {
      const binding = s.vars.get(name);
      if (!binding) continue;
      if (!binding.ready)
        this.fail("ReferenceError", `Cannot access '${name}' before initialization`, node);
      return binding;
    }
  }

  private lookup(name: string, node: t.Node): Value {
    const binding = this.find(name, node);
    if (binding) return binding.value;
    if (globals.has(name)) return globals.get(name);
    if (unavailable.has(name)) unsupported(name, node);
    return this.fail("ReferenceError", `${name} is not defined`, node);
  }

  private assignVariable(name: string, value: Value, node: t.Node): void {
    const binding = this.find(name, node);
    if (!binding) {
      if (globals.has(name) || unavailable.has(name)) unsupported(`assigning to ${name}`, node);
      return this.fail("ReferenceError", `${name} is not defined`, node);
    }
    if (binding.kind === "const") this.fail("TypeError", "Assignment to constant variable.", node);
    binding.value = value;
    this.change({ op: "set", id: binding.id, value: this.snap(value) });
  }

  private context(): Context {
    let s = this.scope;
    while (!s.context) s = s.parent!;
    return s.context;
  }

  private hoist(statements: t.Statement[]): void {
    const active = statements.filter((s) => !isTypeOnly(s));
    for (const s of active)
      if (s.type === "VariableDeclaration" && s.kind !== "var")
        for (const d of s.declarations)
          for (const name of patternNames(d.id)) this.reserve(name, s.kind as BindingKind);
      else if (s.type === "ClassDeclaration") this.reserve(s.id!.name, "class");
    for (const s of active)
      if (s.type === "FunctionDeclaration")
        this.initialize(s.id!.name, this.makeFunction(s, s.id!.name), "function");
  }

  private hoistVars(root: t.Node): void {
    let names = this.varNames.get(root);
    if (!names) {
      const found = new Set<string>();
      const visit = (node: t.Node) => {
        if (isTypeOnly(node)) return;
        if (node.type === "VariableDeclaration" && node.kind === "var")
          for (const d of node.declarations) for (const n of patternNames(d.id)) found.add(n);
        for (const child of children(node)) if (!isFunctionNode(child)) visit(child);
      };
      visit(root);
      this.varNames.set(root, (names = [...found]));
    }
    for (const name of names)
      if (!this.scope.vars.has(name)) this.initialize(name, undefined, "var");
  }

  // ---------------------------------------------------------- statements

  private statements(list: t.Statement[]): Completion {
    for (const s of list) {
      const done = this.statement(s);
      if (done) return done;
    }
    return null;
  }

  private block(list: t.Statement[]): Completion {
    if (!list.some(declaresLexical)) return this.statements(list);
    return this.inScope(this.newScope(this.scope), "block", "", () => {
      this.hoist(list);
      return this.statements(list);
    });
  }

  private statement(node: t.Statement, labels: string[] = []): Completion {
    this.at = node;
    this.tick();
    if (isTypeOnly(node)) return null;
    switch (node.type) {
      case "EmptyStatement":
      case "FunctionDeclaration":
        return null;
      case "ExpressionStatement":
        this.evaluate(node.expression);
        return null;
      case "VariableDeclaration":
        for (const d of node.declarations) this.declare(d, node.kind as BindingKind);
        return null;
      case "ClassDeclaration": {
        const cls = this.makeClass(node, node.id!.name);
        this.initialize(node.id!.name, cls);
        this.step("declare", node.id!, cls, node.id!.name);
        return null;
      }
      case "BlockStatement":
        return this.block(node.body);
      case "IfStatement":
        if (this.condition(node.test)) return this.statement(node.consequent);
        return node.alternate ? this.statement(node.alternate) : null;
      case "WhileStatement":
        while (this.condition(node.test)) {
          const done = this.statement(node.body);
          if (this.leaves(done, labels)) return this.afterLoop(done, labels);
        }
        return null;
      case "DoWhileStatement":
        do {
          const done = this.statement(node.body);
          if (this.leaves(done, labels)) return this.afterLoop(done, labels);
        } while (this.condition(node.test));
        return null;
      case "ForStatement":
        return this.forLoop(node, labels);
      case "ForOfStatement":
      case "ForInStatement":
        return this.forEach(node, labels);
      case "BreakStatement":
      case "ContinueStatement": {
        const type = node.type === "BreakStatement" ? "break" : "continue";
        this.step(type, node);
        return { type, label: node.label?.name };
      }
      case "LabeledStatement": {
        const label = node.label.name;
        const done = this.statement(node.body, [...labels, label]);
        return done?.type === "break" && done.label === label ? null : done;
      }
      case "ReturnStatement": {
        const value = node.argument ? this.evaluate(node.argument) : undefined;
        this.step("return", node, value);
        return { type: "return", value };
      }
      case "SwitchStatement":
        return this.switch(node);
      case "ThrowStatement": {
        const value = this.evaluate(node.argument);
        this.step("throw", node, value);
        throw new Throw(value, node);
      }
      case "TryStatement":
        return this.try(node);
      default:
        return unsupported(node.type, node);
    }
  }

  private condition(node: t.Expression): boolean {
    const result = Boolean(this.evaluate(node));
    this.step("condition", node, result);
    return result;
  }

  /** Whether a finished loop body also ends the loop. */
  private leaves(done: Completion, labels: string[]): boolean {
    if (!done) return false;
    return !(done.type === "continue" && (!done.label || labels.includes(done.label)));
  }

  /** A break aimed at this loop stops here; anything else travels outward. */
  private afterLoop(done: Completion, labels: string[]): Completion {
    if (done?.type === "break" && (!done.label || labels.includes(done.label))) return null;
    return done;
  }

  private forLoop(node: t.ForStatement, labels: string[]): Completion {
    const { init, test, update, body } = node;
    const loop = (): Completion => {
      if (init?.type === "VariableDeclaration") this.statement(init);
      else if (init) this.evaluate(init);
      this.freshLoopScope(lexical);
      while (!test || this.condition(test)) {
        const done = this.statement(body);
        if (this.leaves(done, labels)) return this.afterLoop(done, labels);
        this.freshLoopScope(lexical);
        if (update) this.evaluate(update);
      }
      return null;
    };
    const lexical = init?.type === "VariableDeclaration" && init.kind !== "var";
    if (!lexical) return loop();
    return this.inScope(this.newScope(this.scope), "loop", "", () => {
      this.hoist([init]);
      return loop();
    });
  }

  /**
   * Every iteration owns its loop variables. Only a closure can tell, so the
   * copy is made only then and the learner otherwise keeps seeing one box.
   */
  private freshLoopScope(lexical: boolean): void {
    const old = this.scope;
    if (!lexical || !old.captured) return;
    this.exit(old);
    this.enter(this.newScope(old.parent!), "loop", "");
    for (const [name, b] of old.vars) this.initialize(name, b.value, b.kind);
  }

  private forEach(node: t.ForOfStatement | t.ForInStatement, labels: string[]): Completion {
    const subject = this.evaluate(node.right);
    const values: Iterator<Value> =
      node.type === "ForOfStatement"
        ? this.iterate(subject, node.right)
        : (subject == null ? [] : this.ownKeys(subject)).values();
    const { left, body } = node;
    const turn = (value: Value): Completion => {
      if (left.type === "VariableDeclaration") {
        const { id } = left.declarations[0];
        if (left.kind !== "var")
          for (const name of patternNames(id)) this.reserve(name, left.kind as BindingKind);
        this.bind(id, value, (target, v) => this.initialize((target as t.Identifier).name, v));
      } else this.bind(left, value, (target, v) => this.target(target).set(v));
      this.step("iterate", left, value, this.text(left));
      return this.statement(body);
    };
    const lexical = left.type === "VariableDeclaration" && left.kind !== "var";
    for (let next = values.next(); !next.done; next = values.next()) {
      this.tick();
      const done = lexical
        ? this.inScope(this.newScope(this.scope), "loop", "", () => turn(next.value))
        : turn(next.value);
      if (this.leaves(done, labels)) return this.afterLoop(done, labels);
    }
    return null;
  }

  private switch(node: t.SwitchStatement): Completion {
    const subject = this.evaluate(node.discriminant);
    const run = (): Completion => {
      let start = node.cases.findIndex((c) => {
        if (!c.test) return false;
        const matches = this.evaluate(c.test) === subject;
        this.step("condition", c.test, matches);
        return matches;
      });
      if (start < 0) start = node.cases.findIndex((c) => !c.test);
      if (start < 0) return null;
      for (const c of node.cases.slice(start)) {
        const done = this.statements(c.consequent);
        if (done) return done.type === "break" && !done.label ? null : done;
      }
      return null;
    };
    const all = node.cases.flatMap((c) => c.consequent);
    if (!all.some(declaresLexical)) return run();
    return this.inScope(this.newScope(this.scope), "block", "", () => {
      this.hoist(all);
      return run();
    });
  }

  private try(node: t.TryStatement): Completion {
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
    attempt(() => this.block(node.block.body));
    const { handler, finalizer } = node;
    if (thrown && handler) {
      const { value } = thrown as Throw;
      attempt(() =>
        this.inScope(this.newScope(this.scope), "block", "catch", () => {
          if (handler.param)
            this.bind(handler.param, value, (target, v) =>
              this.initialize((target as t.Identifier).name, v),
            );
          this.step("catch", handler, value);
          return this.block(handler.body.body);
        }),
      );
    }
    const override = finalizer && this.block(finalizer.body);
    if (override) return override;
    if (thrown) throw thrown;
    return done;
  }

  private declare(node: t.VariableDeclarator, kind: BindingKind): void {
    const { id, init } = node;
    if (!init && kind === "var") return;
    const value = init ? this.named(init, id) : undefined;
    this.bind(id, value, (target, v) => {
      const { name } = target as t.Identifier;
      if (kind === "var") this.assignVariable(name, v, target);
      else this.initialize(name, v);
    });
    // Without its type annotation, `const x: number` is simply `x`.
    this.step("declare", node, value, id.type === "Identifier" ? id.name : this.text(id));
  }

  // ------------------------------------------------------------ patterns

  private bind(
    pattern: t.Node,
    value: Value,
    put: (target: t.Node, value: Value) => void,
  ): void {
    const node = uncast(pattern);
    switch (node.type) {
      case "Identifier":
      case "MemberExpression":
        return put(node, value);
      case "AssignmentPattern":
        return this.bind(
          node.left,
          value === undefined ? this.named(node.right, node.left) : value,
          put,
        );
      case "ArrayPattern": {
        const values = this.iterate(value, node);
        for (const element of node.elements) {
          if (element?.type === "RestElement") {
            const rest: Value[] = [];
            for (let n = values.next(); !n.done; n = values.next())
              this.checkSize(rest.push(n.value));
            this.bind(element.argument, new Arr(rest), put);
            continue;
          }
          const next = values.next();
          if (element) this.bind(element, next.done ? undefined : next.value, put);
        }
        return;
      }
      case "ObjectPattern": {
        if (value == null)
          this.fail("TypeError", `Cannot destructure '${value}' as it is ${value}.`, node);
        const used = new Set<string>();
        for (const p of node.properties) {
          if (p.type === "RestElement") {
            const rest = new Obj();
            for (const k of this.ownKeys(value))
              if (!used.has(k)) rest.props[k] = this.getProperty(value, k);
            this.bind(p.argument, rest, put);
            continue;
          }
          const key = this.propertyKey(p);
          used.add(key);
          this.bind(p.value, this.getProperty(value, key), put);
        }
        return;
      }
      default:
        unsupported(node.type, node);
    }
  }

  /** A place that can be read and written, with its object and key evaluated once. */
  private target(node: t.Node): { get: () => Value; set: (v: Value) => void } {
    const place = uncast(node);
    if (place.type === "Identifier")
      return {
        get: () => this.lookup(place.name, place),
        set: (v) => this.assignVariable(place.name, v, place),
      };
    if (place.type !== "MemberExpression") return unsupported(place.type, place);
    if (place.object.type === "Super") unsupported("assigning to super", place);
    const object = this.evaluate(place.object);
    const key = this.memberKey(place);
    const at = <T>(run: () => T) => {
      this.at = place;
      return run();
    };
    return {
      get: () => at(() => this.getProperty(object, key)),
      set: (v) => at(() => this.setProperty(object, key, v)),
    };
  }

  // --------------------------------------------------------- expressions

  evaluate(node: t.Node): Value {
    this.at = node;
    this.tick();
    switch (node.type) {
      case "NumericLiteral":
      case "StringLiteral":
      case "BooleanLiteral":
        return node.value;
      case "NullLiteral":
        return null;
      case "Identifier":
        return this.lookup(node.name, node);
      case "TemplateLiteral": {
        let out = node.quasis[0].value.cooked ?? "";
        node.expressions.forEach((e, i) => {
          out += this.toText(this.evaluate(e)) + (node.quasis[i + 1].value.cooked ?? "");
          this.checkText(out.length);
        });
        return out;
      }
      case "ArrayExpression":
        return new Arr(this.list(node.elements));
      case "ObjectExpression":
        return this.object(node);
      case "FunctionExpression":
      case "ArrowFunctionExpression":
        return this.makeFunction(node, "");
      case "ClassExpression":
        return this.makeClass(node, node.id?.name ?? "");
      case "ThisExpression": {
        const { self, callSuper } = this.context();
        if (callSuper)
          this.fail(
            "ReferenceError",
            "Must call super constructor in derived class before accessing 'this' or returning from derived constructor",
          );
        return self;
      }
      case "SequenceExpression":
        return node.expressions.reduce<Value>((_, e) => this.evaluate(e), undefined);
      case "ConditionalExpression":
        return this.evaluate(this.condition(node.test) ? node.consequent : node.alternate);
      case "LogicalExpression": {
        const left = this.evaluate(node.left);
        return this.needsRight(node.operator, left) ? this.evaluate(node.right) : left;
      }
      case "UnaryExpression":
        return this.unary(node);
      case "BinaryExpression": {
        const left = this.evaluate(node.left);
        const right = this.evaluate(node.right);
        this.at = node;
        return this.binary(node.operator, left, right);
      }
      case "UpdateExpression": {
        const place = this.target(node.argument);
        const old = this.toNumber(place.get());
        const value = node.operator === "++" ? old + 1 : old - 1;
        place.set(value);
        this.step("assign", node, value, this.text(node.argument));
        return node.prefix ? value : old;
      }
      case "AssignmentExpression":
        return this.assign(node);
      case "MemberExpression":
        return this.member(node, this.evaluateObject(node.object));
      case "OptionalMemberExpression":
      case "OptionalCallExpression": {
        const value = this.chain(node);
        return value === SHORT ? undefined : value;
      }
      case "CallExpression": {
        if (node.callee.type === "Super") {
          const { callSuper } = this.context();
          if (!callSuper) this.fail("ReferenceError", "Super constructor may only be called once");
          callSuper!(this.list(node.arguments));
          return undefined;
        }
        const callee = uncast(node.callee);
        if (callee.type !== "MemberExpression")
          return this.callNode(node, this.evaluate(callee), undefined);
        const object = this.evaluateObject(callee.object);
        const fn = this.member(callee, object);
        const self = callee.object.type === "Super" ? this.context().self : object;
        return this.callNode(node, fn, self);
      }
      case "NewExpression": {
        const callee = this.evaluate(node.callee);
        const args = this.list(node.arguments);
        this.at = node;
        if (callee instanceof Cls) return this.construct(callee, args);
        if (callee instanceof Native && callee.construct)
          return this.native(callee, callee.construct, undefined, args);
        if (callee instanceof Fn) unsupported("new on a plain function", node);
        return this.fail("TypeError", `${this.text(node.callee)} is not a constructor`);
      }
      case "TSAsExpression":
      case "TSNonNullExpression":
      case "TSSatisfiesExpression":
      case "TSTypeAssertion":
        return this.evaluate(node.expression);
      default:
        return unsupported(node.type, node);
    }
  }

  /** Evaluates a value that takes the name of the place it is stored in. */
  private named(node: t.Node, place: t.Node | string): Value {
    const value = this.evaluate(node);
    const name =
      typeof place === "string" ? place : place.type === "Identifier" ? place.name : "";
    if ((value instanceof Fn || value instanceof Cls) && !value.name) {
      const source = uncast(node).type;
      if (
        source === "ArrowFunctionExpression" ||
        source === "FunctionExpression" ||
        source === "ClassExpression"
      )
        value.name = name;
    }
    return value;
  }

  private list(nodes: (t.Node | null)[]): Value[] {
    const out: Value[] = [];
    for (const n of nodes) {
      if (!n) out.length++;
      else if (n.type === "SpreadElement")
        for (const v of this.collect(this.evaluate(n.argument), n.argument)) out.push(v);
      else out.push(this.evaluate(n));
      this.checkSize(out.length);
    }
    return out;
  }

  private object(node: t.ObjectExpression): Obj {
    const o = new Obj();
    for (const p of node.properties) {
      if (p.type === "SpreadElement") {
        const source = this.evaluate(p.argument);
        if (source != null)
          for (const k of this.ownKeys(source)) o.props[k] = this.getProperty(source, k);
        continue;
      }
      const key = this.propertyKey(p);
      if (key === "__proto__") unsupported("__proto__", p);
      o.props[key] =
        p.type === "ObjectMethod" ? this.makeFunction(p, key) : this.named(p.value, key);
    }
    return o;
  }

  private propertyKey(p: t.ObjectProperty | t.ObjectMethod | t.ClassMethod | t.ClassProperty): string {
    if (p.computed) return this.toKey(this.evaluate(p.key));
    if (p.key.type === "Identifier") return p.key.name;
    if (p.key.type === "StringLiteral" || p.key.type === "NumericLiteral") return String(p.key.value);
    return unsupported("this kind of property name", p);
  }

  private memberKey(node: t.MemberExpression | t.OptionalMemberExpression): string {
    if (node.computed) return this.toKey(this.evaluate(node.property));
    return (node.property as t.Identifier).name;
  }

  private evaluateObject(node: t.Node): Value {
    return node.type === "Super" ? undefined : this.evaluate(node);
  }

  private member(node: t.MemberExpression | t.OptionalMemberExpression, object: Value): Value {
    const key = this.memberKey(node);
    this.at = node;
    if (node.object.type !== "Super") return this.getProperty(object, key);
    const { home, self } = this.context();
    const parent = home?.parent ?? null;
    if (self instanceof Cls) return parent ? this.getProperty(parent, key) : undefined;
    const getter = findInClass(parent, "getters", key);
    return getter ? this.call(getter, self, []) : findInClass(parent, "methods", key);
  }

  private chain(node: t.Node): Value | typeof SHORT {
    if (node.type === "OptionalMemberExpression") {
      const object = this.chain(node.object);
      if (object === SHORT || (node.optional && object == null)) return SHORT;
      return this.member(node, object);
    }
    if (node.type !== "OptionalCallExpression") return this.evaluate(node);
    const callee = uncast(node.callee);
    let self: Value;
    let fn: Value | typeof SHORT;
    if (callee.type === "OptionalMemberExpression" || callee.type === "MemberExpression") {
      const object =
        callee.type === "MemberExpression"
          ? this.evaluateObject(callee.object)
          : this.chain(callee.object);
      if (object === SHORT) return SHORT;
      if (callee.type === "OptionalMemberExpression" && callee.optional && object == null)
        return SHORT;
      self = object;
      fn = this.member(callee, object);
    } else fn = this.chain(callee);
    if (fn === SHORT || (node.optional && fn == null)) return SHORT;
    return this.callNode(node, fn, self);
  }

  private needsRight(operator: string, left: Value): boolean {
    if (operator.startsWith("&&")) return Boolean(left);
    if (operator.startsWith("||")) return !left;
    return left == null;
  }

  private assign(node: t.AssignmentExpression): Value {
    const { left, right, operator } = node;
    if (left.type === "ArrayPattern" || left.type === "ObjectPattern") {
      const value = this.evaluate(right);
      this.bind(left, value, (target, v) => this.target(target).set(v));
      this.step("assign", node, value, this.text(left));
      return value;
    }
    const place = this.target(left);
    let value: Value;
    if (operator === "=") value = this.named(right, left);
    else {
      const old = place.get();
      if (["&&=", "||=", "??="].includes(operator)) {
        if (!this.needsRight(operator, old)) return old;
        value = this.named(right, left);
      } else {
        const operand = this.evaluate(right);
        this.at = node;
        value = this.binary(operator.slice(0, -1), old, operand);
      }
    }
    place.set(value);
    this.step("assign", node, value, this.text(left));
    return value;
  }

  private unary(node: t.UnaryExpression): Value {
    const { argument, operator } = node;
    if (operator === "delete") {
      const place = uncast(argument);
      if (place.type !== "MemberExpression") return unsupported("delete on this value", node);
      const object = this.evaluate(place.object);
      return this.deleteProperty(object, this.memberKey(place));
    }
    if (operator === "typeof" && argument.type === "Identifier") {
      const { name } = argument;
      if (!this.find(name, argument) && !globals.has(name) && !unavailable.has(name))
        return "undefined";
    }
    const value = this.evaluate(argument);
    switch (operator) {
      case "!":
        return !value;
      case "-":
        return -this.toNumber(value);
      case "+":
        return this.toNumber(value);
      case "~":
        return ~this.toNumber(value);
      case "void":
        return undefined;
      case "typeof":
        return isCallable(value) ? "function" : typeof value;
      default:
        return unsupported(operator, node);
    }
  }

  private binary(operator: string, left: Value, right: Value): Value {
    switch (operator) {
      case "===":
        return left === right;
      case "!==":
        return left !== right;
      case "==":
        return this.looselyEqual(left, right);
      case "!=":
        return !this.looselyEqual(left, right);
      case "instanceof":
        if (right instanceof Cls) return left instanceof Obj && isSubclass(left.cls, right);
        if (right instanceof Native && right.matches) return right.matches(left);
        if (isCallable(right)) return unsupported("instanceof with this function", this.at);
        return this.fail("TypeError", "Right-hand side of 'instanceof' is not callable");
      case "in":
        if (!(right instanceof Obj))
          return this.fail(
            "TypeError",
            `Cannot use 'in' operator to search for '${this.toKey(left)}' in ${this.toText(right)}`,
          );
        return this.hasProperty(right, this.toKey(left));
    }
    if (operator === "+") {
      const [a, b] = [this.toPrimitive(left, "default"), this.toPrimitive(right, "default")];
      if (typeof a !== "string" && typeof b !== "string") return Number(a) + Number(b);
      const text = String(a) + String(b);
      this.checkText(text.length);
      this.tick(text.length >> 6);
      return text;
    }
    // Both sides are primitives from here on, so the host operators are exact.
    const a = this.toPrimitive(left, "number") as number;
    const b = this.toPrimitive(right, "number") as number;
    switch (operator) {
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return a / b;
      case "%":
        return a % b;
      case "**":
        return Number(a) ** b;
      case "<":
        return a < b;
      case "<=":
        return a <= b;
      case ">":
        return a > b;
      case ">=":
        return a >= b;
      case "&":
        return a & b;
      case "|":
        return a | b;
      case "^":
        return a ^ b;
      case "<<":
        return a << b;
      case ">>":
        return a >> b;
      case ">>>":
        return a >>> b;
      default:
        return unsupported(operator, this.at);
    }
  }

  private looselyEqual(left: Value, right: Value): boolean {
    if (left == null || right == null) return left == null && right == null;
    if (left instanceof Obj && right instanceof Obj) return left === right;
    return this.toPrimitive(left, "default") == this.toPrimitive(right, "default");
  }

  // ----------------------------------------------------------- functions

  private makeFunction(node: FunctionNode, name: string, home: Cls | null = null): Fn {
    for (let s: Scope | null = this.scope; s && !s.captured; s = s.parent) s.captured = true;
    if (node.type !== "FunctionExpression" || !node.id) return new Fn(name, node, this.scope, home);
    // A named function expression can call itself by that name.
    const own = node.id.name;
    const scope = this.newScope(this.scope);
    scope.captured = true;
    const fn = new Fn(own, node, scope, home);
    this.inScope(scope, "block", own, () => this.initialize(own, fn, "function"));
    return fn;
  }

  private callNode(node: t.CallExpression | t.OptionalCallExpression, fn: Value, self: Value): Value {
    const args = this.list(node.arguments);
    this.at = node;
    if (!isCallable(fn)) return this.fail("TypeError", `${this.text(node.callee)} is not a function`);
    const value = this.call(fn, self, args);
    if (this.didMutate) this.step("mutate", node, value, this.text(node.callee));
    return value;
  }

  call(fn: Value, self: Value, args: Value[]): Value {
    if (fn instanceof Native) return this.native(fn, fn.run, self, args);
    if (fn instanceof Fn) return this.invoke(fn, args, { self, home: fn.home });
    if (fn instanceof Cls && fn.builtin) return this.construct(fn, args);
    if (fn instanceof Cls)
      return this.fail("TypeError", `Class constructor ${fn.name} cannot be invoked without 'new'`);
    return this.fail("TypeError", `${inspect(fn)} is not a function`);
  }

  private native(fn: Callable, run: Native["run"], self: Value, args: Value[]): Value {
    const node = this.at;
    this.tick(
      fn instanceof Native && constantTime.has(fn.name)
        ? 1 + args.length
        : 1 + this.weight(self) + args.reduce<number>((sum, v) => sum + this.weight(v), 0),
    );
    try {
      const result = run(this, self, args);
      this.at = node;
      if (result instanceof Arr) this.checkSize(result.items.length);
      else if (typeof result === "string") this.checkText(result.length);
      return result;
    } catch (e) {
      if (e instanceof EngineError || e instanceof Throw) throw e;
      if (isHostOverflow(e)) throw this.depthError();
      // Complaints of the real method, such as "Invalid count value: -1".
      if (e instanceof Error) return this.fail(e.name, e.message, node);
      throw e;
    }
  }

  /** Built-in methods cost as much as the data they walk through. */
  private weight(v: Value): number {
    if (typeof v === "string") return v.length >> 4;
    if (v instanceof Arr) return v.items.length >> 2;
    return 0;
  }

  private invoke(fn: Fn, args: Value[], context: Context, label = fn.name): Value {
    if (this.depth >= this.limits.depth) throw this.depthError();
    const { node } = fn;
    const callNode = this.at ?? node;
    const arrow = node.type === "ArrowFunctionExpression";
    const scope = this.newScope(fn.scope, arrow ? null : context);
    const outerFrame = this.frame;
    const frame = ++this.frameSerial;
    this.depth++;
    this.frame = frame;
    this.change({
      op: "call",
      frame: { id: frame, name: label, line: callNode.loc?.start.line ?? 1, scope: scope.id },
    });
    try {
      return this.inScope(scope, "function", label, () => {
        if (!arrow && context.self !== undefined)
          this.change({
            op: "bind",
            scope: scope.id,
            id: ++this.bindingSerial,
            name: "this",
            kind: "this",
            value: this.snap(context.self),
          });
        this.bindParameters(node, args);
        const { body } = node;
        this.hoistVars(body);
        if (body.type === "BlockStatement") this.hoist(body.body);
        this.step("call", callNode, undefined, label);
        if (!context.callSuper) this.assignParameterProperties(node, context.self);
        if (body.type !== "BlockStatement") {
          const value = this.evaluate(body);
          this.step("return", body, value);
          return value;
        }
        const done = this.statements(body.body);
        if (context.callSuper && node.type === "ClassMethod" && node.kind === "constructor")
          this.fail(
            "ReferenceError",
            "Must call super constructor in derived class before accessing 'this' or returning from derived constructor",
          );
        return done?.type === "return" ? done.value : undefined;
      });
    } finally {
      this.change({ op: "return", frame });
      this.frame = outerFrame;
      this.depth--;
      this.at = callNode;
    }
  }

  private bindParameters(node: FunctionNode, args: Value[]): void {
    const params = node.params.filter((p) => !(p.type === "Identifier" && p.name === "this"));
    params.forEach((p, i) => {
      const pattern = p.type === "TSParameterProperty" ? p.parameter : p;
      const [target, value] =
        pattern.type === "RestElement"
          ? [pattern.argument, new Arr(args.slice(i))]
          : [pattern, args[i]];
      this.bind(target, value, (id, v) => this.initialize((id as t.Identifier).name, v, "param"));
    });
  }

  private parameterProperties(node: FunctionNode): string[] {
    return node.params.flatMap((p) =>
      p.type === "TSParameterProperty" ? patternNames(p.parameter) : [],
    );
  }

  private assignParameterProperties(node: FunctionNode, self: Value): void {
    for (const name of this.parameterProperties(node)) {
      const value = this.lookup(name, node);
      this.setProperty(self, name, value);
      this.step("assign", node, value, `this.${name}`);
    }
  }

  // ------------------------------------------------------------- classes

  private makeClass(node: t.Class, name: string): Cls {
    let parent: Cls | null = null;
    if (node.superClass) {
      const value = this.evaluate(node.superClass);
      if (!(value instanceof Cls))
        return isCallable(value)
          ? unsupported(`extending ${value.name}`, node.superClass)
          : this.fail(
              "TypeError",
              `Class extends value ${inspect(value)} is not a constructor or null`,
            );
      parent = value;
    }
    const cls = new Cls(name, parent, node, this.scope);
    const members = node.body.body.filter((m) => !isTypeOnly(m));
    for (const m of members) {
      if (m.type !== "ClassMethod" || m.kind === "constructor") continue;
      const key = this.propertyKey(m);
      const fn = this.makeFunction(m, key, cls);
      if (m.static && m.kind !== "method") unsupported("static getters and setters", m);
      if (m.static) cls.props[key] = fn;
      else if (m.kind === "get") cls.getters.set(key, fn);
      else if (m.kind === "set") cls.setters.set(key, fn);
      else cls.methods.set(key, fn);
    }
    this.fields(cls, cls, true);
    return cls;
  }

  private fields(cls: Cls, self: Obj, isStatic: boolean): void {
    const members = cls.node!.body.body;
    if (!isStatic) {
      const ctor = this.constructorOf(cls);
      for (const name of ctor ? this.parameterProperties(ctor) : [])
        this.setProperty(self, name, undefined);
    }
    const own = members.filter(
      (m) => m.type === "ClassProperty" && Boolean(m.static) === isStatic && !isTypeOnly(m),
    ) as t.ClassProperty[];
    if (!own.length) return;
    this.inScope(this.newScope(cls.scope!, { self, home: cls }), "class", cls.name, () => {
      for (const p of own) {
        const key = this.propertyKey(p);
        self.props[key] = p.value ? this.named(p.value, key) : undefined;
        this.entryWritten(self, key, self.props[key]);
      }
    });
    this.didMutate = false;
  }

  private constructorOf(cls: Cls): t.ClassMethod | undefined {
    return cls.node!.body.body.find(
      (m): m is t.ClassMethod => m.type === "ClassMethod" && m.kind === "constructor",
    );
  }

  private construct(cls: Cls, args: Value[]): Obj {
    if (cls.node && "abstract" in cls.node && cls.node.abstract)
      unsupported("creating an instance of an abstract class", this.at);
    const self = isSubclass(cls, errorClasses.Error) ? new ErrObj(cls) : new Obj(cls);
    this.initializeInstance(cls, self, args);
    return self;
  }

  private initializeInstance(cls: Cls, self: Obj, args: Value[]): void {
    if (cls.builtin) {
      if (args[0] !== undefined) (self as ErrObj).message = this.toText(args[0]);
      return;
    }
    const { parent } = cls;
    const node = this.constructorOf(cls);
    const context: Context = { self, home: cls };
    if (parent) {
      const callSuper = (given: Value[]) => {
        this.initializeInstance(parent, self, given);
        context.callSuper = undefined;
        this.fields(cls, self, false);
        if (node) this.assignParameterProperties(node, self);
      };
      if (!node) return callSuper(args);
      context.callSuper = callSuper;
    } else this.fields(cls, self, false);
    if (!node) return;
    this.invoke(new Fn(cls.name, node, cls.scope!, cls), args, context, `new ${cls.name}`);
  }

  // ---------------------------------------------------------- properties

  private builtinMethod(
    table: Map<string, Native>,
    prototype: object,
    type: string,
    key: string,
  ): Value {
    const method = table.get(key);
    if (method) return method;
    if (key in prototype) unsupported(`${type}.${key}`, this.at);
    return undefined;
  }

  getProperty(o: Value, key: string): Value {
    if (o == null)
      return this.fail("TypeError", `Cannot read properties of ${o} (reading '${key}')`);
    if (typeof o === "string") {
      if (key === "length") return o.length;
      if (/^\d+$/.test(key)) return o[Number(key)];
      return this.builtinMethod(stringMethods, String.prototype, "String", key);
    }
    if (typeof o === "number")
      return this.builtinMethod(numberMethods, Number.prototype, "Number", key);
    if (typeof o === "boolean")
      return this.builtinMethod(booleanMethods, Boolean.prototype, "Boolean", key);
    if (o instanceof Arr) {
      if (key === "length") return o.items.length;
      if (/^\d+$/.test(key)) return o.items[Number(key)];
      return this.builtinMethod(arrayMethods, Array.prototype, "Array", key);
    }
    if (o instanceof MapObj) {
      if (key === "size") return o.entries.size;
      return this.builtinMethod(mapMethods, Map.prototype, "Map", key);
    }
    if (o instanceof SetObj) {
      if (key === "size") return o.values.size;
      return this.builtinMethod(setMethods, Set.prototype, "Set", key);
    }
    if (o instanceof IterObj)
      return this.builtinMethod(iteratorMethods, Object.prototype, "Iterator", key);
    if (key in o.props) return o.props[key];
    if (o instanceof Cls)
      for (let c = o.parent; c; c = c.parent) if (key in c.props) return c.props[key];
    if (isCallable(o)) {
      if (key === "name") return o.name;
      if (o.builtin && !functionMethods.has(key)) unsupported(`${o.builtin}.${key}`, this.at);
      return this.builtinMethod(functionMethods, Function.prototype, "Function", key);
    }
    if (o.builtin) return unsupported(`${o.builtin}.${key}`, this.at);
    const getter = findInClass(o.cls, "getters", key);
    if (getter) return this.call(getter, o, []);
    const method = findInClass(o.cls, "methods", key);
    if (method) return method;
    if (o instanceof ErrObj) {
      if (key === "message") return o.message;
      if (key === "name") return errorName(o);
      if (key === "stack") unsupported("Error.stack", this.at);
    }
    if (key === "constructor" && o.cls) return o.cls;
    return this.builtinMethod(objectMethods, Object.prototype, "Object", key);
  }

  setProperty(o: Value, key: string, value: Value): void {
    if (o == null) this.fail("TypeError", `Cannot set properties of ${o} (setting '${key}')`);
    if (!(o instanceof Obj))
      return this.fail(
        "TypeError",
        `Cannot create property '${key}' on ${typeof o} '${String(o)}'`,
      );
    if (o.builtin) unsupported(`changing ${o.builtin}`, this.at);
    if (key === "__proto__") unsupported("__proto__", this.at);
    if (o.frozen) this.failFrozen(o, key);
    if (o instanceof Arr) return this.setItem(o, key, value);
    if (o instanceof MapObj || o instanceof SetObj || o instanceof IterObj || o instanceof Fn)
      return unsupported("adding properties to this value", this.at);
    if (!(key in o.props)) {
      const setter = findInClass(o.cls, "setters", key);
      if (setter) return void this.call(setter, o, [value]);
      if (findInClass(o.cls, "getters", key))
        this.fail(
          "TypeError",
          `Cannot set property ${key} of #<${o.cls!.name}> which has only a getter`,
        );
    }
    if (o instanceof ErrObj && key === "message") o.message = this.toText(value);
    else o.props[key] = value;
    this.entryWritten(o, key, value);
    // Plain writes become an "assign" step, not a "mutate" step.
    this.didMutate = false;
  }

  private setItem(o: Arr, key: string, value: Value): void {
    if (key === "length") {
      const length = this.toNumber(value);
      if (length >= 0) this.checkSize(length);
      if (!Number.isInteger(length) || length < 0) this.fail("RangeError", "Invalid array length");
      const grows = length > o.items.length;
      o.items.length = length;
      if (grows) this.mutated(o);
      else this.lengthChanged(o);
    } else {
      if (!/^(0|[1-9]\d*)$/.test(key)) unsupported("named properties on an array", this.at);
      const index = Number(key);
      this.checkSize(index + 1);
      o.items[index] = value;
      this.itemWritten(o, index);
    }
    this.didMutate = false;
  }

  private failFrozen(o: Obj, key: string): never {
    const type = o instanceof Arr ? "[object Array]" : `#<${o.cls?.name ?? "Object"}>`;
    return this.fail(
      "TypeError",
      this.hasOwn(o, key)
        ? `Cannot assign to read only property '${key}' of object '${type}'`
        : `Cannot add property ${key}, object is not extensible`,
    );
  }

  private deleteProperty(o: Value, key: string): boolean {
    if (o == null) this.fail("TypeError", "Cannot convert undefined or null to object");
    if (!(o instanceof Obj)) return true;
    if (o.frozen && this.hasOwn(o, key))
      this.fail(
        "TypeError",
        `Cannot delete property '${key}' of ${o instanceof Arr ? "[object Array]" : "#<Object>"}`,
      );
    if (o instanceof Arr) {
      if (/^\d+$/.test(key)) delete o.items[Number(key)];
    } else delete o.props[key];
    this.mutated(o);
    if (this.at) this.step("mutate", this.at, undefined, this.text(this.at));
    return true;
  }

  hasOwn(o: Value, key: string): boolean {
    if (o instanceof Arr) return key === "length" || Object.hasOwn(o.items, key);
    if (o instanceof ErrObj && key === "message") return true;
    return o instanceof Obj && key in o.props;
  }

  private hasProperty(o: Obj, key: string): boolean {
    return (
      this.hasOwn(o, key) ||
      Boolean(findInClass(o.cls, "methods", key) ?? findInClass(o.cls, "getters", key)) ||
      (!(o instanceof Arr) && key in Object.prototype)
    );
  }

  ownKeys(o: Value): string[] {
    if (o == null) this.fail("TypeError", "Cannot convert undefined or null to object");
    const keys =
      o instanceof Arr
        ? Object.keys(o.items)
        : o instanceof Obj
          ? Object.keys(o.props)
          : typeof o === "string"
            ? Object.keys(o)
            : [];
    this.tick(keys.length);
    this.checkSize(keys.length);
    return keys;
  }

  // ---------------------------------------------------------- conversion

  isIterable(v: Value): boolean {
    return (
      typeof v === "string" ||
      v instanceof Arr ||
      v instanceof MapObj ||
      v instanceof SetObj ||
      v instanceof IterObj
    );
  }

  private iterate(v: Value, node: t.Node | null = this.at): Iterator<Value> {
    if (typeof v === "string") return v[Symbol.iterator]();
    if (v instanceof Arr) return v.items[Symbol.iterator]();
    if (v instanceof SetObj) return v.values.values();
    if (v instanceof MapObj) return (mapMethods.get("entries")!.run(this, v, []) as IterObj).iterator;
    if (v instanceof IterObj) return v.iterator;
    return this.fail("TypeError", `${node ? this.text(node) : inspect(v)} is not iterable`, node);
  }

  collect(v: Value, node?: t.Node): Value[] {
    const values = this.iterate(v, node);
    const out: Value[] = [];
    for (let n = values.next(); !n.done; n = values.next()) {
      this.tick();
      this.checkSize(out.push(n.value));
    }
    return out;
  }

  toPrimitive(v: Value, hint: "string" | "number" | "default"): Primitive {
    if (!(v instanceof Obj)) return v;
    for (const name of hint === "string" ? ["toString", "valueOf"] : ["valueOf", "toString"]) {
      const own = v.props[name];
      const method = isCallable(own) ? own : findInClass(v.cls, "methods", name);
      if (method) {
        const result = this.call(method, v, []);
        if (!(result instanceof Obj)) return result;
      } else if (name === "toString") return this.defaultText(v);
    }
    return this.fail("TypeError", "Cannot convert object to primitive value");
  }

  toNumber(v: Value): number {
    return typeof v === "number" ? v : Number(this.toPrimitive(v, "number"));
  }

  toText(v: Value): string {
    return typeof v === "string" ? v : String(this.toPrimitive(v, "string"));
  }

  toKey(v: Value): string {
    return this.toText(v);
  }

  defaultText(o: Obj): string {
    if (o instanceof Arr) return this.join(o, ",");
    if (o instanceof ErrObj) return errorText(o);
    if (isCallable(o)) return unsupported("turning a function into text", this.at);
    if (o instanceof MapObj) return "[object Map]";
    if (o instanceof SetObj) return "[object Set]";
    return "[object Object]";
  }

  private joining: Arr[] = [];

  join(arr: Arr, separator: string): string {
    // An array that contains itself prints as nothing, as in JavaScript.
    if (this.joining.includes(arr)) return "";
    this.joining.push(arr);
    try {
      let out = "";
      for (let i = 0; i < arr.items.length; i++) {
        this.tick();
        const v = arr.items[i];
        out += (i ? separator : "") + (v == null ? "" : this.toText(v));
        this.checkText(out.length);
      }
      return out;
    } finally {
      this.joining.pop();
    }
  }
}
