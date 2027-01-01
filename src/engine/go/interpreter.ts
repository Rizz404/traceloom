import { type Located, type RunError, unsupported } from "../errors";
import { Machine, type RunOptions } from "../machine";
import type { Change, HeapObject, Snap, StepKind } from "../trace";
import { decode, decodeRune, encodeRune, REPLACEMENT, runes } from "./bytes";
import { Checker } from "./check";
import { valueOf } from "./constants";
import { compareKeys } from "./format";
import { natives } from "./natives";
import { formatFloat, wrap } from "./numbers";
import {
  bare,
  type Call,
  type Case,
  type Composite,
  type Expr,
  type FunctionNode,
  guarded,
  type Name,
  parseFile,
  show,
  type Spec,
  type Statement,
  type Stmt,
} from "./parse";
import { quote } from "./quote";
import { display } from "./text";
import {
  ArrayType,
  type Basic,
  type Conversion,
  core,
  Func,
  identical,
  type Interface,
  isByte,
  isInterface,
  isRune,
  type Named,
  Pointer as PointerType,
  type Selection,
  type Signature,
  type Slice as SliceType,
  type Type,
  typeText,
  under,
  type Var,
} from "./types";
import {
  Arr,
  type Binding,
  Box,
  type Caps,
  equals,
  exactly,
  Fn,
  grown,
  Incomparable,
  isContainer,
  type Key,
  keyOf,
  Many,
  MapObj,
  none,
  Panic,
  type Place,
  Pointer,
  pointerTo,
  room,
  Scope,
  Slice,
  sliceOf,
  Struct,
  Twins,
  type Value,
  View,
  zero,
} from "./values";

type Completion = null | { type: "break" | "continue" | "fallthrough"; label?: string } | { type: "return"; value: Value };

/** How a round of a range loop ended when that also ends the loop, or undefined when it goes on. */
type Turn = (round: Value[]) => Completion | undefined;

type HeapThing = Struct | Arr | View | MapObj | Pointer | Fn;

/** A running function, for `defer` and `recover`. */
interface Running {
  defers: ((panic: Panic | null) => void)[];
  /** The panic that this function may stop, because it was deferred. */
  handles: Panic | null;
}

export class GoInterpreter extends Machine<Value, Scope> {
  protected readonly language = "go";
  private readonly globals = new Scope(1, null);
  protected scope = this.globals;
  readonly checker = new Checker();
  private running: Running = { defers: [], handles: null };
  /** Inside the library, whose own steps and variables are not shown. */
  private quiet = false;
  /** Function literals of the library. */
  private readonly libraryNodes = new WeakSet<FunctionNode>();
  /** A value is only looked at, which does not make its slice belong to anything. */
  private looking = false;
  /** Steps so far, recorded or not. */
  private stepCount = 0;
  private readonly pointerTypes = new Map<Type, Type>();
  /** A loop went over more than one entry of a map. */
  usedMapOrder = false;

  constructor(
    private readonly code: string,
    private readonly options: RunOptions = {},
  ) {
    super(options);
  }

  protected program(): void {
    const { result } = this.options;
    const file = parseFile(this.code, this.limits.code);
    const { globals, constants, main } = guarded(() => this.checker.program(file, result === undefined));
    this.change({ op: "enter", scope: 1, parent: null, kind: "global", name: "", frame: 0 });
    for (const spec of constants) this.constSpec(spec);
    for (const spec of globals) this.varSpec(spec);
    const node = main?.decl?.name ?? { loc: null };
    if (main) {
      this.at = node;
      this.invoke(main, undefined, []);
    }
    this.step("end", main?.fn?.body?.close ?? node);
    if (result === undefined) return;
    this.recording = false;
    const { exprs, types } = this.checker.result(result, this.code.split("\n").length + 1);
    const text = this.values(exprs, undefined)
      .map((v, i) => display(this, types[i], v))
      .join(", ");
    this.result = { text, key: text };
  }

  protected uncaught(e: unknown): RunError {
    // The host refuses sizes far beyond every limit.
    if (e instanceof RangeError)
      return { kind: "limit", code: "items", message: "The program asks for more than fits in memory", line: this.at?.loc?.start.line };
    if (!(e instanceof Panic)) throw e;
    let detail = "";
    try {
      detail = this.panicText(e.value);
    } catch {
      // A faulty Error method must not hide the panic itself.
    }
    return { kind: "runtime", code: "panic", detail, message: `panic: ${detail}`, line: e.at?.line, column: e.at?.column };
  }

  private panicText(value: Value): string {
    if (!(value instanceof Box)) return "nil";
    const { type } = value;
    for (const name of ["Error", "String"]) if (this.givesText(type, name)) return decode(this.callMethod(value, name, []) as string);
    if (typeof value.value === "string" && type.kind !== "named") return decode(value.value);
    const text = display(this, type, value.value);
    return type.kind === "named" ? `${typeText(type, true)}(${text})` : text;
  }

  get position(): Located | null {
    return this.at;
  }

  /** The program shows something that another run of real Go could show differently. */
  leaveOpen(): void {
    this.unstable = true;
  }

  // ----------------------------------------------------------- recording

  protected override step(kind: StepKind, node: Located, value?: Value | string, name?: string): void {
    if (this.quiet && kind !== "output") return;
    this.stepCount++;
    this.looking = true;
    super.step(kind, node, value, name);
    this.looking = false;
  }

  protected override change(c: Change): void {
    if (this.quiet && (c.op === "enter" || c.op === "exit" || c.op === "call" || c.op === "return")) return;
    super.change(c);
  }

  protected override exit(scope: Scope): void {
    // Variables without an id, such as those of the library, never held their slice in the trace.
    if (!scope.captured && this.recording) for (const { id, value } of scope.vars.values()) if (id) this.release(value);
    super.exit(scope);
  }

  private knownView(s: Slice): View | undefined {
    return s.array.views?.get(`${s.start}:${s.length}`);
  }

  private release(value: Value | undefined): void {
    if (!(value instanceof Slice)) return;
    const view = this.knownView(value);
    if (view && --view.holders <= 0) value.array.views!.delete(`${value.start}:${value.length}`);
  }

  protected reference(value: Value): Snap {
    if (typeof value === "bigint") {
      const n = Number(value);
      return Number.isSafeInteger(n) ? n : { text: String(value) };
    }
    if (typeof value === "number") return { text: formatFloat(value, "g") };
    if (typeof value === "string") {
      // Every step keeps its own text, so long ones use up what may be recorded.
      this.changeCount += value.length >> 6;
      return decode(value, true);
    }
    if (value instanceof Box) {
      const { type } = value;
      const base = type.kind === "pointer" ? type.to : type;
      const to = value.value instanceof Pointer ? value.value.to : null;
      // An error of the library is shown by its text.
      if (base.kind === "named" && ["errors", "fmt"].includes(base.pkg) && to instanceof Struct && typeof to.items[0] === "string")
        return { text: quote(decode(to.items[0], true)) };
      return this.typed(type, value.value);
    }
    if (value instanceof Pointer) return this.refer(value.to ?? value);
    if (value instanceof Slice) {
      const { array, start, length } = value;
      array.views ??= new Map();
      const key = `${start}:${length}`;
      let view = array.views.get(key);
      if (!view) array.views.set(key, (view = new View(value)));
      if (!this.looking) view.holders++;
      return this.refer(view);
    }
    if (value instanceof Many) return undefined;
    return typeof value === "object" && value !== null ? this.refer(value) : value;
  }

  /** Go shows a nil slice or map as an empty one, which only its type can tell. */
  private typed(type: Type | null, value: Value): Snap {
    const kind = value === null && type ? under(type).kind : "";
    return kind === "slice" ? { text: "[]" } : kind === "map" ? { text: "map[]" } : this.reference(value);
  }

  /** Like `snap`, for a value of a known type. */
  private typedSnap(type: Type, value: Value): Snap {
    return value === null ? this.typed(type, value) : this.snap(value);
  }

  protected describe(o: HeapThing): HeapObject {
    const { looking } = this;
    this.looking = false;
    const object = this.portray(o);
    this.looking = looking;
    return object;
  }

  private portray(o: HeapThing): HeapObject {
    const { id } = o;
    const list = (items: Value[], element: Type | null) => {
      this.changeCount += items.length;
      return items.map((v) => this.typed(element, v));
    };
    if (o instanceof View) return { id, kind: "array", items: list(this.items(o.slice), o.slice.array.element) };
    if (o instanceof Arr) return { id, kind: "array", items: list(o.items, o.element) };
    if (o instanceof MapObj) {
      const { key, value } = o.type;
      this.changeCount += o.entries.size;
      return {
        id,
        kind: "map",
        ...((isRune(key) || isByte(key)) && { name: "rune" }),
        entries: [...o.entries.values()].map(([k, v]) => [this.reference(k), this.typed(value, v)]),
      };
    }
    if (o instanceof Fn) return { id, kind: "function", name: o.name, scope: o.scope.id };
    if (o instanceof Pointer) return { id, kind: "object", name: "*", entries: [["*", this.reference(o.place!.get())]] };
    const name = typeText(o.type, true).replace(/^main\./, "");
    if (name === "list.List") {
      const items: Value[] = [];
      for (let e = o.items[0]; e instanceof Pointer; e = (e.to as Struct).items[0]) items.push(e);
      return { id, kind: "array", name, items: list(items, null) };
    }
    const fields = o.fields.map((f, i): [Snap, Snap] => [f.name, this.typed(f.type, o.items[i])]);
    return { id, kind: "object", name, entries: name === "list.Element" ? fields.filter(([k]) => k === "Value") : fields };
  }

  // --------------------------------------------------------------- panics

  /** Stops the program with one of the errors of the Go runtime. */
  fail(type: "boundsError" | "errorString" | "plainError", text: string): never {
    return this.panic(new Box(this.libraryType("runtime", type), type === "plainError" ? text : `runtime error: ${text}`));
  }

  private failWith(type: "TypeAssertionError" | "PanicNilError", text: string): never {
    const named = this.libraryType("runtime", type);
    return this.panic(new Box(this.pointerType(named), pointerTo(new Struct(named, [text]))));
  }

  /** A type of the library, for values made here. */
  libraryType(path: string, name: string): Named {
    return this.checker.libraryType(path, name);
  }

  pointerType(to: Type): Type {
    let type = this.pointerTypes.get(to);
    if (!type) this.pointerTypes.set(to, (type = new PointerType(to)));
    return type;
  }

  panic(value: Value): never {
    const { quiet } = this;
    this.quiet = false;
    if (this.at) this.step("throw", this.at, value);
    this.quiet = quiet;
    throw new Panic(value, this.at?.loc?.start);
  }

  private failNil(): never {
    return this.fail("errorString", "invalid memory address or nil pointer dereference");
  }

  // ----------------------------------------------------------- variables

  private newScope(parent: Scope): Scope {
    return new Scope(++this.scopeSerial, parent);
  }

  private bind(v: Var, value: Value, kind: Binding["kind"] = "let"): void {
    const own = this.dup(value);
    const id = this.quiet || v.name === "_" ? 0 : ++this.bindingSerial;
    this.scope.vars.set(v, { id, kind, value: own });
    if (id && this.recording) this.change({ op: "bind", scope: this.scope.id, id, name: v.name, kind, value: this.typedSnap(v.type!, own) });
  }

  private binding(v: Var): [Binding, Scope] {
    for (let s: Scope | null = this.scope; s; s = s.parent) {
      const found = s.vars.get(v);
      if (found) return [found, s];
    }
    // A package variable of the library gets its value when something first needs it.
    const { quiet, scope, globals } = this;
    this.quiet = true;
    this.scope = globals;
    this.varSpec(this.checker.initial.get(v)!);
    this.quiet = quiet;
    this.scope = scope;
    return [globals.vars.get(v)!, globals];
  }

  private setVariable(b: Binding, type: Type, value: Value): void {
    if (isContainer(b.value)) return this.overwrite(b.value, value as Struct | Arr);
    if (b.id) this.adopt(b.value, value);
    b.value = value;
    if (b.id && this.recording) this.change({ op: "set", id: b.id, value: this.typedSnap(type, value) });
    if (b.self) this.mutated(b.self);
  }

  /**
   * A slice that replaces the only one of its kind keeps its place in the trace, so that a loop of
   * appends records what is new and not the whole slice each time.
   */
  private adopt(old: Value, value: Value): void {
    if (!this.recording || !(old instanceof Slice)) return;
    const view = this.knownView(old);
    if (!(value instanceof Slice) || !view?.id || view.holders !== 1 || this.knownView(value)) return this.release(old);
    old.array.views!.delete(`${old.start}:${old.length}`);
    value.array.views ??= new Map();
    value.array.views.set(`${value.start}:${value.length}`, view);
    view.slice = value;
    view.holders = 0;
    const { didMutate } = this;
    this.updateView(view, old, value);
    this.didMutate = didMutate;
  }

  private updateView(view: View, old: Slice, value: Slice): void {
    const item = (s: Slice, i: number) => s.array.items[s.start + i];
    const both = Math.min(old.length, value.length);
    const same = old.array === value.array && old.start === value.start;
    for (let i = same ? both : 0; i < both; i++) if (item(old, i) !== item(value, i)) return this.mutated(view);
    for (let i = both; i < value.length; i++) this.itemWritten(view, i, item(value, i));
    if (value.length < old.length) this.lengthWritten(view, value.length);
  }

  /** Structs and arrays are values: storing one stores a copy. */
  dup(v: Value): Value {
    if (!isContainer(v)) return v;
    this.tick(1 + (v.items.length >> 2));
    const items = v.items.map((x) => this.dup(x));
    return v instanceof Struct ? new Struct(v.type, items) : new Arr(items, v.element);
  }

  private zero(type: Type): Value {
    return zero(type, (length) => {
      this.checkSize(length);
      this.tick(1 + (length >> 1));
    });
  }

  /** Copies into a struct or array that stays where it is, because pointers may point at it. */
  private overwrite(to: Struct | Arr, from: Struct | Arr): void {
    if (to === from) return;
    this.tick(1 + (to.items.length >> 2));
    from.items.slice().forEach((v, i) => {
      const old = to.items[i];
      if (isContainer(old)) return this.overwrite(old, v as Struct | Arr);
      to.items[i] = v;
      if (to instanceof Arr) this.noteWrite(to, i);
      this.refreshPointer(to, i);
    });
    this.mutated(to);
    if (to instanceof Arr && this.recording) for (const view of [...(to.views?.values() ?? [])]) this.mutated(view);
  }

  private refreshPointer(o: Struct | Arr, index: number): void {
    const pointer = o.refs?.get(index);
    if (pointer) this.mutated(pointer);
  }

  private noteWrite(o: Arr, index: number): void {
    o.twins?.last.set(index + o.shift, { by: o, value: o.items[index] });
  }

  /** Writes a field or an element. */
  store(o: Struct | Arr, index: number, value: Value): void {
    const old = o.items[index];
    if (isContainer(old)) return this.overwrite(old, value as Struct | Arr);
    if (o.id) this.adopt(old, value);
    o.items[index] = value;
    this.didMutate = true;
    if (o instanceof Struct) this.fieldWritten(o, index, value);
    else {
      this.noteWrite(o, index);
      if (this.recording) {
        this.itemWritten(o, index, value);
        for (const view of o.views?.values() ?? []) {
          const at = index - view.slice.start;
          if (at >= 0 && at < view.slice.length) this.itemWritten(view, at, value);
        }
      }
    }
    this.refreshPointer(o, index);
  }

  private fieldWritten(o: Struct, index: number, value: Value): void {
    if (!o.id || !this.recording) return;
    const { name, type } = o.fields[index];
    if (o.type.kind !== "named" || o.type.pkg !== "container/list")
      return this.change({ op: "entry", id: o.id, key: name, value: this.typedSnap(type, value) });
    // The length is what every change of a list writes last.
    if (name === "len" || name === "Value") this.mutated(o);
  }

  private read(o: Arr, index: number): Value {
    const value = o.items[index];
    if (o.twins) {
      const last = o.twins.last.get(index + o.shift);
      if (last && last.by !== o && last.value !== value) this.leaveOpen();
    }
    return value;
  }

  items(s: Slice | null): Value[] {
    if (!s) return [];
    const { array, start, length } = s;
    if (array.twins) return Array.from({ length }, (_, i) => this.read(array, start + i));
    return array.items.slice(start, start + length);
  }

  element(s: Slice, index: number): Value {
    return this.read(s.array, s.start + index);
  }

  setElement(s: Slice, index: number, value: Value): void {
    this.store(s.array, s.start + index, value);
  }

  // ------------------------------------------------------------ pointers

  private pointerAt(o: Struct | Arr, index: number): Pointer {
    const item = o.items[index];
    if (isContainer(item)) return pointerTo(item);
    o.refs ??= new Map();
    let pointer = o.refs.get(index);
    if (!pointer) {
      pointer = new Pointer(null, { get: () => o.items[index], set: (v) => this.store(o, index, v) });
      o.refs.set(index, pointer);
    }
    return pointer;
  }

  /** A pointer to a value that no variable holds. */
  private pointerToNew(value: Value): Pointer {
    if (isContainer(value)) return pointerTo(value);
    const cell: { value: Value } = { value };
    const pointer: Pointer = new Pointer(null, {
      get: () => cell.value,
      set: (v) => {
        if (pointer.id) this.adopt(cell.value, v);
        cell.value = v;
        this.mutated(pointer);
      },
    });
    return pointer;
  }

  private address(e: Expr): Pointer {
    const inner = bare(e);
    switch (inner.type) {
      case "Name": {
        const v = inner.refers as Var;
        const [b, scope] = this.binding(v);
        scope.captured = true;
        if (isContainer(b.value)) return pointerTo(b.value);
        return (b.self ??= new Pointer(null, { get: () => b.value, set: (value) => this.setVariable(b, v.type!, value) }));
      }
      case "Selector":
        if (inner.refers) return unsupported("a pointer to a variable of a package", inner);
        return this.pointerAt(...this.locate(this.evaluate(inner.object), inner.selection!.path));
      case "Index": {
        const [object, at] = this.operands([inner.object, inner.indexes[0]]);
        return this.pointerAt(...this.slot(object, at as bigint));
      }
      case "Star": {
        const pointer = this.evaluate(inner.value);
        return pointer instanceof Pointer ? pointer : this.failNil();
      }
      default:
        return this.pointerToNew(this.evaluate(inner));
    }
  }

  deref(v: Value): Value {
    if (!(v instanceof Pointer)) return this.failNil();
    return v.to ?? v.place!.get();
  }

  setThrough(v: Value, value: Value): void {
    if (!(v instanceof Pointer)) return this.failNil();
    if (v.to) this.overwrite(v.to, value as Struct | Arr);
    else v.place!.set(value);
  }

  private structOf(v: Value): Struct {
    return (v instanceof Struct ? v : this.deref(v)) as Struct;
  }

  /** The struct and the position of the field at the end of a path. */
  private locate(base: Value, path: number[]): [Struct, number] {
    let s = this.structOf(base);
    for (const i of path.slice(0, -1)) s = this.structOf(s.items[i]);
    return [s, path.at(-1)!];
  }

  /** Where an element of a slice, array or pointer to an array is. */
  private slot(base: Value, at: bigint): [Arr, number] {
    const object = base instanceof Pointer ? this.deref(base) : base;
    if (object instanceof Slice) return [object.array, object.start + this.inRange(at, object.length)];
    const array = object as Arr | null;
    return [array!, this.inRange(at, array?.items.length ?? 0)];
  }

  private inRange(at: bigint, length: number): number {
    if (at >= 0n && at < BigInt(length)) return Number(at);
    return this.fail("boundsError", `index out of range [${at}]${at < 0n ? "" : ` with length ${length}`}`);
  }

  // ----------------------------------------------------------------- maps

  private comparing<T>(problem: string, run: () => T): T {
    try {
      return run();
    } catch (e) {
      if (e instanceof Incomparable) return this.fail("errorString", `${problem} ${typeText(e.type, true)}`);
      throw e;
    }
  }

  private keyOf(key: Value): Key {
    return this.comparing("hash of unhashable type", () => keyOf(key, () => this.tick()));
  }

  equal(a: Value, b: Value): boolean {
    return this.comparing("comparing uncomparable type", () => equals(a, b, () => this.tick()));
  }

  private mapGet(map: Value, key: Value, type: Type): [Value, boolean] {
    const k = this.keyOf(key);
    const entry = map instanceof MapObj ? map.entries.get(k) : undefined;
    return entry ? [entry[1], true] : [this.zero(type), false];
  }

  private mapSet(map: Value, key: Value, value: Value): void {
    if (!(map instanceof MapObj)) return this.fail("plainError", "assignment to entry in nil map");
    const k = this.keyOf(key);
    const own = this.dup(value);
    let entry = map.entries.get(k);
    if (entry) {
      if (map.id) this.adopt(entry[1], own);
      entry[1] = own;
    } else {
      this.checkSize(map.entries.size + 1);
      map.entries.set(k, (entry = [this.dup(key), own]));
    }
    this.didMutate = true;
    if (map.id && this.recording)
      this.change({ op: "entry", id: map.id, key: this.snap(entry[0]), value: this.typedSnap(map.type.value, own) });
  }

  sortedEntries(map: MapObj, key: Type): [Value, Value][] {
    this.tick(map.entries.size);
    return [...map.entries.values()].sort(([a], [b]) => compareKeys(this, key, a, b));
  }

  // ---------------------------------------------------------- statements

  private statements(list: Stmt[]): Completion {
    for (const s of list) {
      const done = this.statement(s);
      if (done) return done;
    }
    return null;
  }

  private within(body: () => Completion, kind: "block" | "loop" = "block"): Completion {
    return this.inScope(this.newScope(this.scope), kind, "", body);
  }

  private scoped(list: Stmt[]): Completion {
    const outer = this.scope;
    this.enter(this.newScope(outer), "block", "");
    try {
      return this.statements(list);
    } finally {
      this.exit(this.scope);
      this.scope = outer;
    }
  }

  /** Errors inside the library are reported where the program called it. */
  private look(node: Located): void {
    if (!this.quiet) this.at = node;
  }

  private text(node: Located): string {
    return this.quiet ? "" : this.code.slice(node.start ?? 0, node.end ?? 0);
  }

  private statement(s: Stmt, labels: string[] = []): Completion {
    this.look(s);
    this.tick();
    switch (s.type) {
      case "Empty":
      case "Type":
        return null;
      case "Block":
        return s.declares ? this.scoped(s.body) : this.statements(s.body);
      case "Expression":
        this.callStatement(s, () => this.evaluate(s.value));
        return null;
      case "Assign":
        this.assignment(s);
        return null;
      case "Var":
        s.specs.forEach(this.varSpec, this);
        return null;
      case "Const":
        s.specs.forEach(this.constSpec, this);
        return null;
      case "If":
        return s.declares ? this.within(() => this.if(s)) : this.if(s);
      case "For":
        return s.declares ? this.within(() => this.for(s, labels), "loop") : this.for(s, labels);
      case "Range":
        return this.range(s, labels);
      case "Switch":
        return s.declares ? this.within(() => this.switch(s, labels)) : this.switch(s, labels);
      case "TypeSwitch":
        return s.declares ? this.within(() => this.typeSwitch(s, labels)) : this.typeSwitch(s, labels);
      case "Labeled":
        return this.labeled(s, labels);
      case "Break":
      case "Continue":
        return this.jump(s);
      case "Fallthrough":
        return { type: "fallthrough" };
      case "Return":
        return this.return(s);
      case "Defer":
        this.defer(s);
        return null;
    }
  }

  // The cases of a statement have methods of their own, because each keeps a part of the host's stack
  // for as long as the statements inside it run.

  private if(s: Statement<"If">): Completion {
    if (s.init) this.statement(s.init);
    if (this.condition(s.test)) return this.statement(s.body);
    return s.otherwise ? this.statement(s.otherwise) : null;
  }

  private labeled({ label, body }: Statement<"Labeled">, labels: string[]): Completion {
    const done = this.statement(body, [...labels, label.name]);
    return done?.type === "break" && done.label === label.name ? null : done;
  }

  private jump(s: Statement<"Break" | "Continue">): Completion {
    const type = s.type === "Break" ? "break" : "continue";
    this.step(type, s);
    return { type, label: s.label?.name };
  }

  private return(s: Statement<"Return">): Completion {
    const values = this.values(s.values, s.converts).map((v) => this.dup(v));
    this.look(s);
    this.step("return", s, values.length === 1 ? values[0] : undefined);
    return { type: "return", value: values.length === 1 ? values[0] : new Many(values) };
  }

  /** Every call takes a place in the path through the program, also one that changes nothing. */
  private condition(e: Expr): boolean {
    const result = this.evaluate(e) as boolean;
    this.step("condition", e, result);
    return result;
  }

  /** Whether a finished loop body also ends the loop. */
  private leaves(done: Completion, labels: string[]): boolean {
    if (!done) return false;
    return !(done.type === "continue" && (!done.label || labels.includes(done.label)));
  }

  /** A break aimed at this statement stops here; anything else travels outward. */
  private after(done: Completion, labels: string[]): Completion {
    if (done?.type === "break" && (!done.label || labels.includes(done.label))) return null;
    return done;
  }

  private for(s: Statement<"For">, labels: string[]): Completion {
    if (s.init) this.statement(s.init);
    while (!s.test || this.condition(s.test)) {
      const done = this.statement(s.body);
      if (this.leaves(done, labels)) return this.after(done, labels);
      if (s.declares) this.freshLoopScope();
      if (s.post) this.statement(s.post);
    }
    return null;
  }

  /**
   * Every iteration owns its loop variables. Only a closure or a pointer can tell, so the copy is
   * made only then and the learner otherwise keeps seeing one box.
   */
  private freshLoopScope(): void {
    const old = this.scope;
    if (!old.captured) return;
    this.exit(old);
    this.enter(this.newScope(old.parent!), "loop", "");
    for (const [v, b] of old.vars) this.bind(v, b.value, b.kind);
  }

  private range(s: Statement<"Range">, labels: string[]): Completion {
    const { targets, define } = s;
    const subject = this.evaluate(s.subject);
    const type = core(s.subject.of!)!;
    const wanted = targets.length;
    const place = wanted ? { start: targets[0].start, end: targets.at(-1)!.end, loc: targets[0].loc } : s;
    const run = (round: Value[]): Completion => {
      targets.forEach((target, i) => {
        const box = s.converts?.[i];
        const value = box ? new Box(box, this.dup(round[i])) : round[i];
        if (!define) this.target(target)().set(value);
        else if (s.fresh![i]) this.bind(s.fresh![i]!, value);
      });
      this.step("iterate", place, wanted ? round[wanted - 1] : undefined, wanted ? this.text(place) : undefined);
      return this.statement(s.body);
    };
    const turn: Turn = (round) => {
      this.look(place);
      this.tick();
      const done = define ? this.inScope(this.newScope(this.scope), "loop", "", () => run(round)) : run(round);
      this.look(s);
      return this.leaves(done, labels) ? this.after(done, labels) : undefined;
    };
    const each = (count: number, item?: (i: number) => Value): Completion => {
      for (let i = 0; i < count; i++) {
        const done = turn(wanted > 1 && item ? [BigInt(i), item(i)] : [BigInt(i)]);
        if (done !== undefined) return done;
      }
      return null;
    };
    switch (type.kind) {
      case "basic":
        return typeof subject === "string" ? this.rangeText(subject, turn) : this.rangeCount(subject as bigint, turn);
      case "slice": {
        const slice = subject as Slice | null;
        return each(slice?.length ?? 0, (i) => this.element(slice!, i));
      }
      case "array":
      case "pointer": {
        const { length } = (type.kind === "array" ? type : core(type.to)) as ArrayType;
        if (wanted < 2) return each(length);
        // The loop goes over a copy of an array, but sees changes through a pointer.
        const array = (type.kind === "array" ? this.dup(subject) : this.deref(subject)) as Arr;
        return each(length, (i) => this.read(array, i));
      }
      case "map":
        return this.rangeMap(subject as MapObj | null, turn);
      default:
        return this.rangeFunction(subject, turn);
    }
  }

  private rangeCount(count: bigint, turn: Turn): Completion {
    for (let i = 0n; i < count; i++) {
      const done = turn([i]);
      if (done !== undefined) return done;
    }
    return null;
  }

  private rangeText(text: string, turn: Turn): Completion {
    for (let i = 0; i < text.length; ) {
      const [rune, size] = decodeRune(text, i);
      const done = turn([BigInt(i), BigInt(rune)]);
      if (done !== undefined) return done;
      i += size;
    }
    return null;
  }

  private rangeMap(map: MapObj | null, turn: Turn): Completion {
    if (!map) return null;
    const keys = [...map.entries.keys()];
    const { order } = this.options;
    if (order === 1) keys.reverse();
    else if (order === 2) keys.push(...keys.splice(0, 1));
    this.tick(keys.length);
    if (keys.length > 1) this.usedMapOrder = true;
    for (const key of keys) {
      const entry = map.entries.get(key);
      if (!entry) continue;
      const done = turn([...entry]);
      if (done !== undefined) return done;
    }
    // Go may or may not visit an entry that is added during the loop.
    const before = new Set(keys);
    if ([...map.entries.keys()].some((k) => !before.has(k))) this.leaveOpen();
    return null;
  }

  /** Hands the body of the loop to an iterator, as a function. */
  private rangeFunction(iterator: Value, turn: Turn): Completion {
    const { quiet, scope, frame, running } = this;
    let done: Completion | undefined;
    const run = (args: Value[]): Value => {
      if (done !== undefined) return this.fail("errorString", "range function continued iteration after function for loop body returned false");
      const inner = { quiet: this.quiet, scope: this.scope, frame: this.frame, running: this.running };
      Object.assign(this, { quiet, scope, frame, running });
      try {
        done = turn(args);
      } finally {
        Object.assign(this, inner);
      }
      return done === undefined;
    };
    this.call(iterator, [new Fn("yield", scope, null, undefined, run)]);
    return done ?? null;
  }

  private cases(list: Case[], labels: string[], matches: (c: Case) => boolean, enter: (c: Case) => void = () => {}): Completion {
    let at = list.findIndex((c) => c.tests && matches(c));
    if (at < 0) at = list.findIndex((c) => !c.tests);
    if (at < 0) return null;
    for (const c of list.slice(at)) {
      const run = () => {
        enter(c);
        return this.statements(c.body);
      };
      const done = c.declares ? this.within(run) : run();
      if (done?.type !== "fallthrough") return this.after(done, labels);
    }
    return null;
  }

  private switch(s: Statement<"Switch">, labels: string[]): Completion {
    if (s.init) this.statement(s.init);
    const subject = s.tag ? this.evaluate(s.tag) : true;
    return this.cases(s.cases, labels, (c) =>
      c.tests!.some((test) => {
        const value = this.evaluate(test);
        this.look(test);
        const result = this.equal(subject, value);
        this.step("condition", test, result);
        return result;
      }),
    );
  }

  private typeSwitch(s: Statement<"TypeSwitch">, labels: string[]): Completion {
    if (s.init) this.statement(s.init);
    const subject = this.evaluate(s.subject) as Box | null;
    return this.cases(
      s.cases,
      labels,
      (c) =>
        c.tests!.some((test, i) => {
          const type = c.types![i];
          const result = type ? subject !== null && this.checker.matches(subject.type, type) : subject === null;
          this.look(test);
          this.step("condition", test, result);
          return result;
        }),
      (c) => {
        const only = c.types!.length === 1 ? c.types![0] : null;
        if (c.bound) this.bind(c.bound, only && !isInterface(only) ? subject!.value : subject);
      },
    );
  }

  private varSpec(spec: Spec): void {
    this.look(spec);
    const vars = spec.vars!;
    const values = spec.values.length ? this.values(spec.values, spec.converts) : vars.map((v) => this.zero(v.type!));
    this.look(spec);
    vars.forEach((v, i) => this.bind(v, values[i]));
    vars.forEach((v, i) => this.step("declare", spec, values[i], v.name));
  }

  private constSpec(spec: Spec): void {
    this.look(spec);
    for (const v of spec.vars!) {
      const value = valueOf(this.checker.constants.get(v)!.value, v.type!);
      this.bind(v, value, "const");
      this.step("declare", spec, value, v.name);
    }
  }

  private assignment(s: Statement<"Assign">): void {
    const { targets, operator, values, fresh } = s;
    // Everything is read before anything is written, as in a swap.
    const apart = (list: Value[]) => (list.length > 1 ? list.map((v) => this.dup(v)) : list);
    if (operator === ":=" || operator === "=") {
      const late = targets.map((t, i) => (fresh?.[i] ? null : this.target(t)));
      const list = apart(operator === "=" && values.length > 1 ? this.swapped(targets, values) : this.values(values, s.converts));
      this.look(s);
      const places = late.map((l) => l?.());
      targets.forEach((t, i) => {
        this.look(operator === "=" ? t : s);
        if (fresh?.[i]) this.bind(fresh[i]!, list[i]);
        else places[i]!.set(list[i]);
      });
      this.look(s);
      targets.forEach((t, i) => this.step(fresh?.[i] ? "declare" : "assign", s, list[i], this.text(t)));
      return;
    }
    const [target] = targets;
    const late = this.target(target);
    const isStep = operator === "++" || operator === "--";
    const operand = isStep ? null : this.evaluate(values[0]);
    this.look(s);
    const place = late();
    const old = place.get();
    const one = typeof old === "number" ? 1 : 1n;
    const value = this.binary(isStep ? operator[0] : operator.slice(0, -1), old, isStep ? one : operand, target.of!);
    place.set(value);
    this.step("assign", s, value, this.text(target));
  }

  /**
   * Go reads the values that come after the first write to memory before all others. It only shows
   * when several of them fail.
   */
  private swapped(targets: Expr[], values: Expr[]): Value[] {
    const late = values.map((v) => this.hold(v));
    const first = targets.findIndex((t) => bare(t).type !== "Name") + 1 || values.length;
    const others = late.slice(first).map((read) => read());
    return [...late.slice(0, first).map((read) => read()), ...others];
  }

  /**
   * A place to write to. This runs the functions in it, the function it returns finds the place, and
   * only reading or writing the place can fail.
   */
  private target(e: Expr): () => Place {
    const inner = bare(e);
    switch (inner.type) {
      case "Name": {
        if (inner.name === "_") return () => ({ get: () => null, set: () => {} });
        const v = inner.refers as Var;
        const [b] = this.binding(v);
        return () => ({ get: () => b.value, set: (value) => this.setVariable(b, v.type!, value) });
      }
      case "Selector": {
        if (inner.refers) return unsupported("changing a variable of a package", inner);
        const object = this.hold(inner.object);
        const { path } = inner.selection!;
        return () => {
          const base = object();
          return { get: () => this.field(base, path), set: (value) => this.store(...this.locate(base, path), value) };
        };
      }
      case "Index": {
        const [object, index] = [this.hold(inner.object), this.hold(inner.indexes[0])];
        const isMap = core(inner.object.of!)!.kind === "map";
        return () => {
          const [base, at] = [object(), index()];
          if (isMap) return { get: () => this.mapGet(base, at, inner.of!)[0], set: (value) => this.mapSet(base, at, value) };
          return {
            get: () => this.read(...this.slot(base, at as bigint)),
            set: (value) => this.store(...this.slot(base, at as bigint), value),
          };
        };
      }
      case "Star": {
        const pointer = this.hold(inner.value);
        return () => {
          const p = pointer();
          return { get: () => this.deref(p), set: (value) => this.setThrough(p, value) };
        };
      }
      default:
        return unsupported("assigning to this", inner);
    }
  }

  // --------------------------------------------------------- expressions

  /** The values of a list, or of one call that returns several. */
  private values(list: Expr[], converts: Conversion[] | undefined): Value[] {
    if (list.length !== 1) return this.operands(list);
    const v = this.evaluate(list[0]);
    return v instanceof Many ? this.boxed(v, converts) : [v];
  }

  private boxed({ values }: Many, converts: Conversion[] | undefined): Value[] {
    return values.map((v, i) => (converts?.[i] ? new Box(converts[i]!, this.dup(v)) : v));
  }

  private operands(list: Expr[]): Value[] {
    let last = list.length - 1;
    while (last > 0 && !list[last].calls) last--;
    // Only a function that comes later can change what an earlier expression reads.
    for (let i = 0; i < last; i++) if (!this.isSettled(list[i])) return list.map((e) => this.hold(e)).map((late) => late());
    const values: Value[] = [];
    for (const e of list) values.push(this.evaluate(e));
    return values;
  }

  /** Whether no function can change what an expression gives once it has been evaluated. */
  private isSettled(e: Expr): boolean {
    const inner = bare(e);
    if (inner.constant !== undefined || inner.type === "Function") return true;
    if (inner.type === "Name") return inner.refers?.kind !== "var" || !inner.refers.shared;
    return inner.type === "Call" && inner.action === "call";
  }

  /**
   * Go first runs the functions in an expression and only then reads variables that these functions
   * may change. This runs the functions, and returns what reads the rest.
   */
  private hold(e: Expr): () => Value {
    if (e.constant === undefined) {
      const late = this.holdParts(e);
      const { box } = e;
      if (late) return box ? () => new Box(box, this.dup(late())) : late;
    }
    const value = this.evaluate(e);
    return () => value;
  }

  private holdParts(e: Expr): (() => Value) | null {
    switch (e.type) {
      case "Paren":
        return this.hold(e.value);
      case "Name":
        return e.refers?.kind === "var" && e.refers.shared ? () => this.compute(e) : null;
      case "Binary": {
        if (e.operator === "&&" || e.operator === "||") return null;
        const left = this.hold(e.left);
        const right = this.hold(e.right);
        return () => this.binaryNode(e, left(), right());
      }
      case "Unary": {
        if (e.operator === "&") return null;
        const value = this.hold(e.value);
        return () => this.unary(e.operator, value(), e.of!);
      }
      case "Star": {
        const value = this.hold(e.value);
        return () => this.deref(value());
      }
      case "Selector": {
        const { selection } = e;
        if (!selection?.field) return null;
        const object = this.hold(e.object);
        return () => this.field(object(), selection.path);
      }
      case "Index": {
        if (this.checker.functionOf(e)) return null;
        const [object, at] = [this.hold(e.object), this.hold(e.indexes[0])];
        return () => this.index(e, object(), at());
      }
      case "Call": {
        if (e.action !== "convert") return null;
        const value = this.hold(e.args[0]);
        return () => this.convert(value(), e.args[0].of!, e.of!);
      }
      default:
        return null;
    }
  }

  evaluate(e: Expr): Value {
    if (e.ready !== undefined) {
      this.tick();
      return e.ready;
    }
    if (e.constant !== undefined) {
      const value = valueOf(e.constant, e.box ?? e.of!);
      return (e.ready = e.box ? new Box(e.box, value) : value);
    }
    const value = this.compute(e);
    return e.box ? new Box(e.box, this.dup(value)) : value;
  }

  private compute(e: Expr): Value {
    this.look(e);
    this.tick();
    switch (e.type) {
      case "Paren":
        return this.evaluate(e.value);
      case "Name":
        return this.name(e);
      case "Function":
        return this.closure(e.fn);
      case "Composite":
        return this.composite(e);
      case "Selector":
        return this.selector(e);
      case "Index":
        return this.indexNode(e);
      case "Slice":
        return this.slice(e);
      case "Assert":
        return this.assert(e);
      case "Call":
        return this.callNode(e);
      case "Star":
        return this.star(e);
      case "Unary":
        return e.operator === "&" ? this.address(e.value) : this.unary(e.operator, this.evaluate(e.value), e.of!);
      case "Binary":
        if (e.operator === "&&") return this.evaluate(e.left) && this.evaluate(e.right);
        if (e.operator === "||") return this.evaluate(e.left) || this.evaluate(e.right);
        return this.both(e);
      default:
        return unsupported(show(e), e);
    }
  }

  private name(e: Name): Value {
    const { refers } = e;
    if (refers?.kind === "var") return this.binding(refers)[0].value;
    const fn = this.checker.functionOf(e);
    return fn ? new Fn(fn.name, this.globals, fn) : null;
  }

  private star(e: Extract<Expr, { type: "Star" }>): Value {
    const pointer = this.evaluate(e.value);
    this.look(e);
    return this.deref(pointer);
  }

  private both(e: Extract<Expr, { type: "Binary" }>): Value {
    if (e.right.calls && !this.isSettled(e.left)) return this.holdParts(e)!();
    const left = this.evaluate(e.left);
    const right = this.evaluate(e.right);
    this.look(e);
    return this.binaryNode(e, left, right);
  }

  private indexNode(e: Extract<Expr, { type: "Index" }>): Value {
    const fn = this.checker.functionOf(e);
    if (fn) return new Fn(fn.name, this.globals, fn);
    const [object, at] = this.operands([e.object, e.indexes[0]]);
    this.look(e);
    return this.index(e, object, at);
  }

  private closure(fn: FunctionNode): Fn {
    for (let s: Scope | null = this.scope; s && !s.captured; s = s.parent) s.captured = true;
    if (this.quiet) this.libraryNodes.add(fn);
    return new Fn(fn.name || "func", this.scope, fn);
  }

  private composite(e: Composite): Value {
    const value = this.literal(e);
    return e.pointer ? this.pointerToNew(value) : value;
  }

  private literal(e: Composite): Value {
    const type = e.of!;
    const u = core(type)!;
    if (u.kind === "map") {
      const map = new MapObj(u);
      for (const { key, value } of e.items) this.mapSet(map, this.evaluate(key!), this.evaluate(value));
      this.didMutate = false;
      return map;
    }
    const whole = this.zero(u.kind === "struct" ? type : new ArrayType((u as SliceType).element, e.length!)) as Struct | Arr;
    const values = this.operands(e.items.map((item) => item.value));
    e.items.forEach((item, i) => (whole.items[item.index!] = this.dup(values[i])));
    return u.kind === "slice" ? new Slice(whole as Arr, 0, e.length!, exactly(e.length!)) : whole;
  }

  private field(object: Value, path: number[]): Value {
    const [s, i] = this.locate(object, path);
    return s.items[i];
  }

  private selector(e: Extract<Expr, { type: "Selector" }>): Value {
    if (e.refers?.kind === "var") return this.binding(e.refers)[0].value;
    const fn = this.checker.functionOf(e);
    if (fn) return new Fn(fn.name, this.globals, fn);
    const { method, path, field } = e.selection!;
    const needsAddress = method?.pointer && !path.length && under(e.object.of!).kind !== "pointer";
    const base = needsAddress ? this.address(e.object) : this.evaluate(e.object);
    this.look(e);
    return field ? this.field(base, path) : this.bound(base, e.selection!, e.name);
  }

  /** A method together with the value it is called on. */
  private bound(base: Value, { path, method }: Selection, name: string): Fn {
    let value = base;
    if (path.length) {
      const [s, i] = this.locate(base, path);
      value = s.items[i];
      if (method?.pointer && !(value instanceof Pointer) && under(s.fields[i].type).kind !== "pointer") value = this.pointerAt(s, i);
    }
    if (!method) return value instanceof Box ? this.methodOf(value, name) : this.failNil();
    if (!method.pointer) {
      const { kind } = under(method.receiver!);
      const isMissing = value === null && (kind === "struct" || kind === "array" || kind === "basic");
      value = this.dup(value instanceof Pointer || isMissing ? this.deref(value) : value);
    }
    return new Fn(method.label, this.globals, method, value);
  }

  private methodOf(box: Box, name: string): Fn {
    return this.bound(box.value, this.checker.methodOf(box.type, name)!, name);
  }

  callMethod(box: Box, name: string, args: Value[]): Value {
    return this.call(this.methodOf(box, name), args);
  }

  /** Whether a type has the method `Error` or `String` that fmt uses. */
  givesText(type: Type, name: string): boolean {
    const found = this.checker.methodOf(type, name)?.type as Signature | undefined;
    return found !== undefined && !found.params.length && found.results.length === 1 && typeText(found.results[0]) === "string";
  }

  private index(e: Extract<Expr, { type: "Index" }>, object: Value, at: Value): Value {
    const u = core(e.object.of!)!;
    if (u.kind === "map") {
      const [value, found] = this.mapGet(object, at, u.value);
      return e.pair ? new Many([value, found]) : value;
    }
    if (typeof object === "string") return BigInt(object.charCodeAt(this.inRange(at as bigint, object.length)));
    return this.read(...this.slot(object, at as bigint));
  }

  private slice(e: Extract<Expr, { type: "Slice" }>): Value {
    const u = core(e.object.of!)!;
    let object: Value = u.kind === "array" ? this.deref(this.address(e.object)) : this.evaluate(e.object);
    const [low = 0n, high, max] = e.parts.map((p) => (p ? (this.evaluate(p) as bigint) : undefined));
    this.look(e);
    if (u.kind === "pointer") object = this.deref(object);
    if (typeof object === "string") {
      const [from, to] = this.bounds(low, high ?? BigInt(object.length), object.length, "length");
      return object.slice(from, to);
    }
    const isArray = object instanceof Arr;
    const whole = object instanceof Arr ? new Slice(object, 0, object.items.length, exactly(object.items.length)) : (object as Slice | null);
    if (!whole) {
      this.bounds(low, high ?? 0n, 0, "capacity", max);
      return null;
    }
    const end = high ?? BigInt(whole.length);
    if ((max ?? end) > BigInt(Math.min(...whole.caps)) && !whole.isSure) this.leaveOpen();
    const [from, to] = this.bounds(low, end, whole.caps[0], isArray ? "length" : "capacity", max);
    // Memory that no slice has shown yet holds zero values.
    const { array, start } = whole;
    this.checkSize(start + to);
    while (array.items.length < start + to) array.items.push(this.zero(array.element!));
    const caps = max === undefined ? (whole.caps.map((c) => c - from) as unknown as Caps) : exactly(Number(max) - from);
    return new Slice(array, start + from, to - from, caps);
  }

  private bounds(low: bigint, high: bigint, size: number, what: "length" | "capacity", max?: bigint): [number, number] {
    const out = (range: string, detail = ""): never => this.fail("boundsError", `slice bounds out of range [${range}]${detail}`);
    const limit = BigInt(size);
    const detail = (n: bigint) => (n < 0n ? "" : ` with ${what} ${size}`);
    if (max !== undefined) {
      if (max < 0n || max > limit) out(`::${max}`, detail(max));
      if (high < 0n || high > max) out(high < 0n ? `:${high}:` : `:${high}:${max}`);
      if (low < 0n || low > high) out(low < 0n ? `${low}::` : `${low}:${high}:`);
    }
    if (high < 0n || high > limit) out(`:${high}`, detail(high));
    if (low < 0n || low > high) out(low < 0n ? `${low}:` : `${low}:${high}`);
    return [Number(low), Number(high)];
  }

  private assert(e: Extract<Expr, { type: "Assert" }>): Value {
    const object = this.evaluate(e.object) as Box | null;
    const to = e.target!;
    this.look(e);
    const fits = object !== null && this.checker.matches(object.type, to);
    const value = fits ? (isInterface(to) ? object : object.value) : null;
    if (e.pair) return new Many([fits ? value : this.zero(to), fits]);
    if (fits) return value;
    const wanted = typeText(to, true);
    const own = object ? typeText(object.type, true) : "nil";
    if (object && isInterface(to)) {
      const missing = [...(under(to) as Interface).methods.keys()].sort().find((m) => !this.checker.methodOf(object.type, m));
      return this.failWith("TypeAssertionError", `interface conversion: ${own} is not ${wanted}: missing method ${missing}`);
    }
    const from = isInterface(to) ? "interface" : typeText(e.object.of!, true);
    return this.failWith("TypeAssertionError", `interface conversion: ${from} is ${own}, not ${wanted}`);
  }

  // ----------------------------------------------------------- operators

  private unary(operator: string, value: Value, type: Type): Value {
    if (operator === "!") return !value;
    if (operator === "+") return value;
    if (typeof value === "number") return -value;
    const u = core(type) as Basic;
    return wrap(operator === "-" ? -(value as bigint) : ~(value as bigint), u.bits, u.unsigned);
  }

  private binaryNode(e: Extract<Expr, { type: "Binary" }>, left: Value, right: Value): Value {
    const [a, b] = [left as number, right as number];
    switch (e.operator) {
      case "==":
        return this.equal(left, right);
      case "!=":
        return !this.equal(left, right);
      case "<":
        return a < b;
      case "<=":
        return a <= b;
      case ">":
        return a > b;
      case ">=":
        return a >= b;
      default:
        return this.binary(e.operator, left, right, e.of!);
    }
  }

  private binary(operator: string, a: Value, b: Value, type: Type): Value {
    if (typeof a === "string") {
      const text = a + (b as string);
      this.checkText(text.length);
      this.tick(text.length >> 6);
      return text;
    }
    // Type parameters may still differ in size, but not in a program that has been checked.
    const u = core(type) as Basic;
    if (typeof a === "number") {
      const y = b as number;
      const x = operator === "+" ? a + y : operator === "-" ? a - y : operator === "*" ? a * y : a / y;
      return u.bits === 32 ? Math.fround(x) : x;
    }
    return wrap(this.whole(operator, a as bigint, b as bigint, u), u.bits, u.unsigned);
  }

  private whole(operator: string, a: bigint, b: bigint, u: Basic): bigint {
    switch (operator) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
      case "%":
        if (!b) return this.fail("errorString", "integer divide by zero");
        return operator === "/" ? a / b : a % b;
      case "&":
        return a & b;
      case "|":
        return a | b;
      case "^":
        return a ^ b;
      case "&^":
        return a & ~b;
      default:
        if (b < 0n) return this.fail("errorString", "negative shift amount");
        if (b >= BigInt(u.bits)) return operator === "<<" || a >= 0n ? 0n : -1n;
        return operator === "<<" ? a << b : a >> b;
    }
  }

  private convert(value: Value, from: Type, to: Type): Value {
    const [a, b] = [core(from)!, core(to)!];
    if (b.kind === "basic" && b.group === "int") return this.toWhole(value as bigint | number, b);
    if (b.kind === "basic" && b.group === "float") return b.bits === 32 ? Math.fround(Number(value)) : Number(value);
    if (b.kind === "basic" && b.group === "string") {
      if (typeof value === "bigint") return encodeRune(value >= 0n && value <= 0x10ffffn ? Number(value) : REPLACEMENT);
      if (a.kind !== "slice") return value;
      const items = this.items(value as Slice | null);
      this.tick(items.length >> 2);
      const text = items.map((c) => (isByte(a.element) ? String.fromCharCode(Number(c)) : encodeRune(Number(c)))).join("");
      this.checkText(text.length);
      return text;
    }
    if (b.kind === "slice" && typeof value === "string") {
      const items = isByte(b.element) ? Array.from(value, (c) => BigInt(c.charCodeAt(0))) : runes(value).map(BigInt);
      const { length } = items;
      this.checkSize(length);
      this.tick(length >> 2);
      const own = room(length, b.element);
      return sliceOf(items, b.element, [own, length <= 32 ? 32 : own, length]);
    }
    if (b.kind === "array" && a.kind === "slice") {
      const items = this.items(value as Slice | null);
      if (items.length < b.length)
        this.fail("errorString", `cannot convert slice with length ${items.length} to array or pointer to array with length ${b.length}`);
      return this.dup(new Arr(items.slice(0, b.length), b.element));
    }
    return value instanceof Struct && !identical(from, to) ? new Struct(to, (this.dup(value) as Struct).items) : value;
  }

  private toWhole(value: bigint | number, { bits, unsigned }: Basic): bigint {
    if (typeof value === "bigint") return wrap(value, bits, unsigned);
    const whole = Math.trunc(value);
    if (whole >= (unsigned ? 0 : -(2 ** (bits - 1))) && whole < 2 ** (unsigned ? bits : bits - 1)) return BigInt(whole);
    // What comes out depends on the processor.
    this.leaveOpen();
    return wrap(Number.isFinite(whole) ? BigInt(whole) : -(1n << 63n), bits, unsigned);
  }

  // --------------------------------------------------------------- calls

  private callNode(e: Call): Value {
    if (e.action === "convert") {
      const value = this.evaluate(e.args[0]);
      this.look(e);
      return this.convert(value, e.args[0].of!, e.of!);
    }
    if (e.action === "builtin") return this.builtin(e);
    const { fn, args } = this.prepare(e);
    this.look(e);
    const value = fn instanceof Fn && !fn.run ? this.invoke(fn.code!, fn, args) : this.call(fn, args);
    if (this.didMutate) this.step("mutate", e, value, this.text(e.callee));
    return value;
  }

  private prepare(e: Call): { fn: Value; args: Value[] } {
    const fn = this.evaluate(e.callee);
    const args = e.converts ? this.boxed(this.evaluate(e.args[0]) as Many, e.converts) : this.operands(e.args);
    if (e.rest) {
      const extra = args.splice(e.rest.from).map((v) => this.dup(v));
      args.push(extra.length ? sliceOf(extra, e.rest.type) : null);
    }
    return { fn, args };
  }

  call(fn: Value, args: Value[], handles: Panic | null = null): Value {
    if (!(fn instanceof Fn)) return this.failNil();
    return fn.run ? fn.run(args) : this.invoke(fn.code!, fn, args, handles);
  }

  private invoke(code: FunctionNode | Func, fn: Fn | undefined, args: Value[], handles: Panic | null = null): Value {
    const isDeclared = code instanceof Func;
    if (isDeclared && !code.decl!.fn.body) return this.native(code, fn?.receiver === undefined ? args : [fn.receiver, ...args]);
    const node = isDeclared ? this.checker.load(code) : code;
    const label = isDeclared ? code.label : fn!.name;
    const callNode = this.at ?? {};
    const { quiet, running } = this;
    this.quiet = isDeclared ? code.pkg !== "main" : this.libraryNodes.has(node);
    this.running = { defers: [], handles };
    const scope = this.newScope(fn?.scope ?? this.globals);
    try {
      return this.inCall(scope, label, callNode, () => {
        if (node.receiver) this.bind(node.receiver, fn!.receiver!, "param");
        node.params!.forEach((p, i) => p && this.bind(p, args[i], "param"));
        node.results?.forEach((r) => this.bind(r, this.zero(r.type!)));
        if (fn) this.step("call", callNode, undefined, label);
        return this.body(node, this.running);
      });
    } finally {
      this.quiet = quiet;
      this.running = running;
    }
  }

  private body(node: FunctionNode, running: Running): Value {
    if (!node.defers && !node.results) {
      const done = this.statements(node.body!.body);
      return done?.type === "return" ? done.value : none;
    }
    return this.fullBody(node, running);
  }

  /** Runs a body with named results or with calls that wait for its end. */
  private fullBody(node: FunctionNode, running: Running): Value {
    const { results } = node;
    const types = (node.of as Signature).results;
    let value: Value = none;
    const run = () => {
      const done = this.statements(node.body!.body);
      if (done?.type !== "return" || done.value === none) return;
      ({ value } = done);
      const list = value instanceof Many ? value.values : [value];
      // A bare return keeps what the named results hold.
      if (results && list.length) results.forEach((r, i) => this.setVariable(this.binding(r)[0], r.type!, list[i]));
    };
    if (types.length) value = types.length === 1 ? this.zero(types[0]) : new Many(types.map((t) => this.zero(t)));
    this.withDefers(run, running);
    if (!results) return value;
    const list = results.map((r) => this.dup(this.binding(r)[0].value));
    return list.length === 1 ? list[0] : new Many(list);
  }

  private withDefers(run: () => void, { defers }: Running): void {
    const { scope } = this;
    const attempt = (part: () => void, before: Panic | null): Panic | null => {
      try {
        part();
        return before?.recovered ? null : before;
      } catch (e) {
        if (!(e instanceof Panic)) throw e;
        return e;
      } finally {
        this.scope = scope;
      }
    };
    let panic = attempt(run, null);
    for (let next = defers.pop(); next; next = defers.pop()) {
      const [deferred, before] = [next, panic];
      panic = attempt(() => deferred(before), before);
    }
    if (panic) throw panic;
  }

  private defer(s: Statement<"Defer">): void {
    const call = s.call as Call;
    let run: (panic: Panic | null) => void;
    if (call.action === "builtin") {
      const name = show(call.callee);
      const args = this.operands(call.args);
      run = () => name === "recover" || this.runBuiltin(call, name, args);
    } else {
      const { fn, args } = this.prepare(call);
      const own = args.map((a) => this.dup(a));
      run = (panic) => this.call(fn, own, panic);
    }
    this.running.defers.push((panic) => {
      this.look(s);
      const before = this.stepCount;
      run(panic);
      if (this.stepCount === before || this.didMutate) this.step("mutate", s, undefined, this.text(call.callee));
    });
    this.look(s);
    this.step("mutate", s);
  }

  private native(fn: Func, args: Value[]): Value {
    this.tick(1 + args.reduce<number>((sum, v) => sum + this.weight(v), 0));
    const node = this.at;
    const result = natives[`${fn.pkg}.${fn.label}`](this, args);
    this.at = node;
    if (typeof result === "string") {
      this.checkText(result.length);
      this.tick(result.length >> 6);
    } else if (result instanceof Slice) this.checkSize(result.length);
    return result;
  }

  /** Library functions cost as much as the data they walk through. */
  private weight(v: Value): number {
    if (typeof v === "string") return v.length >> 4;
    return v instanceof Slice ? v.length >> 2 : 0;
  }

  // ------------------------------------------------------------ builtins

  private builtin(e: Call): Value {
    const name = show(e.callee);
    if (name === "new") return this.pointerToNew(this.zero(e.args[0].of!));
    if (name === "make") return this.make(e);
    const args = this.operands(e.args);
    this.look(e);
    const value = this.runBuiltin(e, name, args);
    // The assignment around it shows what append does.
    if (name === "append") this.didMutate = false;
    if (this.didMutate) this.step("mutate", e, value, name);
    return value;
  }

  private make(e: Call): Value {
    const u = core(e.args[0].of!)!;
    const [length = 0n, cap = length] = this.operands(e.args.slice(1)) as bigint[];
    this.look(e);
    if (u.kind === "map") return new MapObj(u);
    const { element } = u as SliceType;
    const most = 1n << 47n;
    if (length < 0n || length > most) this.fail("errorString", "makeslice: len out of range");
    if (cap < length || cap > most) this.fail("errorString", "makeslice: cap out of range");
    const count = Number(length);
    return new Slice(this.zero(new ArrayType(element, count)) as Arr, 0, count, exactly(Number(cap)));
  }

  private runBuiltin(e: Call, name: string, args: Value[]): Value {
    const [first, second] = args;
    /** The elements to append or copy, which may be the bytes of a string. */
    const listOf = (v: Value) =>
      typeof v === "string" ? Array.from(v, (c) => BigInt(c.charCodeAt(0))) : this.items(v as Slice | null).map((x) => this.dup(x));
    switch (name) {
      case "len":
        return BigInt(this.lengthOf(first));
      case "cap":
        if (!(first instanceof Slice)) return BigInt(this.lengthOf(first));
        if (!first.isSure) this.leaveOpen();
        return BigInt(first.caps[0]);
      case "append": {
        const added = e.spread ? listOf(second) : args.slice(1).map((v) => this.dup(v));
        const { refers } = bare(e.args[0]);
        const moves = refers?.kind === "var" && refers.appends > 1 && !refers.foreign;
        return this.append(first as Slice | null, added, (core(e.of!) as SliceType).element, !e.spread, moves);
      }
      case "copy": {
        const to = first as Slice | null;
        const from = listOf(second);
        const count = Math.min(to?.length ?? 0, from.length);
        this.tick(count >> 2);
        for (let i = 0; i < count; i++) this.setElement(to!, i, from[i]);
        return BigInt(count);
      }
      case "delete":
        if (first instanceof MapObj && first.entries.delete(this.keyOf(second))) this.mutated(first);
        return none;
      case "clear":
        if (first instanceof MapObj) {
          first.entries.clear();
          this.mutated(first);
        } else if (first instanceof Slice) {
          this.tick(first.length >> 2);
          const { element } = core(e.args[0].of!) as SliceType;
          for (let i = 0; i < first.length; i++) this.setElement(first, i, this.zero(element));
        }
        return none;
      case "min":
      case "max":
        return args.reduce((a, b) => {
          if (typeof a === "number") return name === "min" ? Math.min(a, b as number) : Math.max(a, b as number);
          return (name === "min" ? b! < a! : b! > a!) ? b : a;
        });
      case "panic":
        if (first === null) return this.failWith("PanicNilError", "panic called with nil argument (use GODEBUG=panicnil=1 to disable it)");
        return this.panic(first);
      default: {
        const { handles } = this.running;
        if (!handles || handles.recovered) return null;
        handles.recovered = true;
        this.step("catch", e, handles.value);
        return handles.value;
      }
    }
  }

  private lengthOf(v: Value): number {
    if (v instanceof Pointer) return this.lengthOf(this.deref(v));
    if (typeof v === "string" || v instanceof Slice) return v.length;
    return v instanceof MapObj ? v.entries.size : v instanceof Arr ? v.items.length : 0;
  }

  private append(old: Slice | null, added: Value[], element: Type, listed: boolean, moves: boolean): Slice | null {
    if (!added.length) return old;
    const before = old?.length ?? 0;
    const length = before + added.length;
    this.checkSize(length);
    this.tick(added.length >> 2);
    if (old && length <= Math.min(...old.caps)) {
      const { array, start } = old;
      added.forEach((v, i) => {
        const at = start + before + i;
        if (at < array.items.length) return this.store(array, at, v);
        array.items[at] = v;
        this.noteWrite(array, at);
      });
      return new Slice(array, start, length, old.caps);
    }
    const caps = grown(old, length, element, listed, moves);
    this.tick(before >> 4);
    const array = new Arr([...this.items(old).map((v) => this.dup(v)), ...added], element);
    if (old && length <= Math.max(...old.caps)) {
      // Some builds of the program write into the old memory here.
      array.twins = old.array.twins ??= new Twins();
      array.shift = old.array.shift + old.start;
      for (let i = before; i < length; i++) this.noteWrite(array, i);
    }
    return new Slice(array, 0, length, caps);
  }
}
