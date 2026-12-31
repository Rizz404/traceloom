import { isHostOverflow, limit, type Located, type RunError } from "../errors";
import { Machine, type RunOptions } from "../machine";
import type { HeapObject, Snap, StepKind } from "../trace";
import { defaultOf, shown } from "./check";
import { Compiler } from "./compiler";
import { lib } from "./library";
import { constantOf, find, type NativeCode, seeded } from "./natives";
import { compareFloats, doubleBits, floatBits, floatText, hashLong, hashText } from "./numbers";
import { parseProgram, parseResult, type Program } from "./parse";
import { LinkedTable } from "./tables";
import {
  ArrayType,
  CHAR,
  type ClassInfo,
  ClassType,
  type Constant,
  core,
  DOUBLE,
  FLOAT,
  type FieldInfo,
  functionOf,
  inherited,
  type MethodInfo,
  methodsOf,
  sameParameters,
  type Type,
  typeName,
  VOID,
} from "./types";
import {
  Arr,
  Box,
  type BoxKind,
  Builder,
  ClassObj,
  CollectorObj,
  Entry,
  Exc,
  Fn,
  Frame,
  Inst,
  IterObj,
  MapObj,
  MapView,
  Obj,
  Opt,
  RandomObj,
  Scope,
  Seq,
  SetObj,
  Str,
  StreamObj,
  type Table,
  Throw,
  type Value,
} from "./values";

export interface Walk {
  hasNext: () => boolean;
  next: () => Value;
  remove?: () => void;
}

/** Library parameters that take a function. */
const functionParameters = new WeakMap<MethodInfo, (MethodInfo | null)[]>();

const arrayCodes = new Map(Object.entries({ int: "I", long: "J", double: "D", float: "F", boolean: "Z", char: "C", byte: "B", short: "S" }));

export class Runtime extends Machine<Value, Scope> {
  protected readonly language = "java";
  private readonly globals = new Scope(1, null);
  protected scope = this.globals;
  /** The object of a compact source file. */
  main: Inst | null = null;
  /** The class whose static fields are shown like global variables. */
  mainClass: ClassInfo | null = null;
  /** The enum constant that is being created. */
  naming: { label: string; ordinal: number } | null = null;
  /** Set when a hash code came from the identity of an object, which differs between runs. */
  isVague = false;
  private readonly strings = new Map<string, Str>();
  private readonly boxes = new Map<string, Box>();
  private readonly serials = new WeakMap<Obj, number>();
  private lastSerial = 0;
  private source: string;
  private readonly showing: Obj[] = [];

  constructor(
    private readonly code: string,
    private readonly options: RunOptions = {},
  ) {
    super(options);
    this.source = code;
  }

  protected program(): void {
    const { result } = this.options;
    const program = parseProgram(this.code, this.limits.code);
    const { cls, main, compiled } = this.compile(program, result);
    this.mainClass = cls;
    this.change({ op: "enter", scope: 1, parent: null, kind: "global", name: "", frame: 0 });
    if (cls.start) this.start(cls);
    let self: Inst | null = null;
    if (cls.isImplicit || (main && !main.isStatic)) self = this.create(cls, null, [], null, null, true);
    if (compiled) {
      this.recording = false;
      const value = compiled.run(new Frame(compiled.slots.size, self));
      if (compiled.type === VOID) this.result = { text: "", key: "void" };
      else {
        const visible = shown(compiled.type, value);
        this.result = { text: this.literal(visible), key: this.exactKey(visible) };
      }
      return;
    }
    this.at = main!.node;
    this.invoke(main!, self, main!.params.length ? [new Arr(new ClassType(core.String), [])] : []);
    this.step("end", main!.node!.body!.close);
  }

  private compile(program: Program, result: string | undefined) {
    try {
      const compiler = new Compiler(this);
      const { cls, main } = compiler.program(program, result === undefined);
      if (result === undefined) return { cls, main, compiled: null };
      this.source = result;
      const compiled = compiler.result(parseResult(result, this.code.split("\n").length + 1), cls);
      this.source = this.code;
      return { cls, main, compiled };
    } catch (e) {
      if (isHostOverflow(e)) limit("code", "The program is nested too deeply");
      throw e;
    }
  }

  protected uncaught(e: unknown): RunError {
    // The host refuses sizes far beyond every limit.
    if (e instanceof RangeError)
      return { kind: "limit", code: "items", message: "The program asks for more than fits in memory", line: this.at?.loc?.start.line };
    if (!(e instanceof Throw)) throw e;
    const { cls } = e.value;
    let message = cls.fullName;
    let detail: string | undefined;
    try {
      message = this.toText(e.value);
      detail = message.startsWith(`${cls.fullName}: `) ? message.slice(cls.fullName.length + 2) : undefined;
    } catch {
      // A faulty getMessage must not hide the exception itself.
    }
    return { kind: "runtime", code: cls.name || cls.fullName, detail, message, line: e.loc?.start.line, column: e.loc?.start.column };
  }

  get position(): Located | null {
    return this.at;
  }

  set position(at: Located | null) {
    this.at = at;
  }

  text(node: { start: number; end: number }): string {
    return this.source.slice(node.start, node.end);
  }

  // ----------------------------------------------------------- recording

  override step(kind: StepKind, node: Located, value?: Value | string, name?: string): void {
    super.step(kind, node, value, name);
  }

  begin(node: Located, cost = 1): void {
    this.at = node;
    this.tick(cost);
  }

  protected reference(value: Value | string): Snap {
    if (typeof value !== "object" || value === null) return typeof value === "bigint" ? String(value) : value;
    if (value instanceof Str) return value.value;
    if (value instanceof Box) return this.boxSnap(value);
    if (value instanceof Inst && value.label) return { text: value.label };
    if (value instanceof ClassObj) return { native: value.simpleName };
    if (value instanceof CollectorObj || value instanceof RandomObj) return { native: value instanceof RandomObj ? "Random" : "Collector" };
    return this.refer(value);
  }

  private boxSnap({ kind, value }: Box): Snap {
    if (typeof value === "boolean") return value;
    if (kind === "Character") return { text: this.charLiteral(value as number) };
    if (typeof value === "bigint") return Number.isSafeInteger(Number(value)) ? Number(value) : { text: String(value) };
    return kind === "Double" || kind === "Float" ? { text: floatText(value, kind === "Float") } : value;
  }

  protected describe(o: Obj): HeapObject {
    const { id } = o;
    const pairs = (entries: Entry[]) => {
      this.changeCount += entries.length;
      return entries.map((e): [Snap, Snap] => [this.reference(e.key), this.reference(e.value)]);
    };
    if (o instanceof Arr) return { id, kind: "array", items: this.references(o.items.map((v) => shown(o.of, v))) };
    if (o instanceof Seq) return { id, kind: "array", name: o.cls.name, items: this.references(o.items) };
    if (o instanceof Opt) return { id, kind: "array", name: o.cls.name, items: this.references(o.value === undefined ? [] : [o.value]) };
    if (o instanceof SetObj) return { id, kind: "set", items: this.references(o.table.entries().map((e) => e.key)) };
    if (o instanceof MapObj) return { id, kind: "map", entries: pairs(o.table.entries()) };
    if (o instanceof MapView) {
      const entries = o.map.table.entries();
      return { id, kind: "set", items: this.references(o.kind === "entries" ? entries : entries.map((e) => (o.kind === "keys" ? e.key : e.value))) };
    }
    if (o instanceof Entry) return { id, kind: "map", name: "Entry", entries: pairs([o]) };
    if (o instanceof Builder) return { id, kind: "object", name: "StringBuilder", entries: [["text", o.text]] };
    if (o instanceof Fn) return { id, kind: "function", name: o.name, ...(o.scope && { scope: o.scope.id }) };
    if (o instanceof Inst) {
      const fields = o.cls.slots.map((f): [Snap, Snap] => [f.name, this.reference(shown(f.type, o.fields[f.index]))]);
      this.changeCount += fields.length;
      if (o instanceof Exc) return { id, kind: "error", name: o.cls.name, entries: [["message", this.reference(o.message)], ...fields] };
      return { id, kind: "object", name: o.cls.name || "anonymous", entries: fields };
    }
    if (o instanceof StreamObj || o instanceof IterObj) return { id, kind: "iterator", name: o instanceof StreamObj ? "stream" : "iterator" };
    return { id, kind: "object", name: "Object", entries: [] };
  }

  // ----------------------------------------------------------- variables

  private readonly newScope = (parent: Scope): Scope => new Scope(++this.scopeSerial, parent);

  newFrame(size: number, self: Value): Frame {
    return new Frame(size, self);
  }

  inBlock<T>(kind: "block" | "loop", body: () => T): T {
    return this.inScope(this.newScope(this.scope), kind, "", body);
  }

  /** The scope around a function that is made now. It outlives its block. */
  capture(): Scope {
    for (let s: Scope | null = this.scope; s && !s.captured; s = s.parent) s.captured = true;
    return this.scope;
  }

  private bind(scope: number, name: string, value: Value, kind: "let" | "param" | "this"): number {
    const id = ++this.bindingSerial;
    if (this.recording) this.change({ op: "bind", scope, id, name, kind, value: this.snap(value) });
    return id;
  }

  declareLocal(f: Frame, slot: number, name: string, value: Value, kind: "let" | "param" = "let"): void {
    f.scopes[slot] = this.scope.id;
    f.ids[slot] = this.bind(this.scope.id, name, value, kind);
  }

  /** A variable without a value is not shown before it gets one. */
  reserveLocal(f: Frame, slot: number): void {
    f.scopes[slot] = this.scope.id;
    f.ids[slot] = 0;
  }

  assignLocal(f: Frame, slot: number, name: string, value: Value, node: Located): void {
    if (f.ids[slot]) this.setBinding(f.ids[slot], value);
    else f.ids[slot] = this.bind(f.scopes[slot], name, value, "let");
    this.step("assign", node, value, name);
  }

  private setBinding(id: number, value: Value): void {
    if (this.recording) this.change({ op: "set", id, value: this.snap(value) });
  }

  setField(o: Inst, field: FieldInfo, value: Value): void {
    o.fields[field.index] = value;
    const visible = shown(field.type, value);
    if (field.binding) this.setBinding(field.binding, visible);
    this.entryWritten(o, field.name, visible);
    this.didMutate = false;
  }

  writeField(o: Inst, field: FieldInfo, value: Value, node: Located, name: string): void {
    this.setField(o, field, value);
    this.step("assign", node, shown(field.type, value), name);
  }

  setStatic(field: FieldInfo, value: Value): void {
    field.value = value;
    if (field.binding) this.setBinding(field.binding, shown(field.type, value));
  }

  writeStatic(field: FieldInfo, value: Value, node: Located, name: string): void {
    this.setStatic(field, value);
    this.step("assign", node, shown(field.type, value), name);
  }

  showStatic(field: FieldInfo, name: string): void {
    field.binding = this.bind(1, name, shown(field.type, field.value), "let");
  }

  /** Declares a field of the main class, which learners see as a global variable. */
  showField(field: FieldInfo, value: Value, node: Located, self: Inst | null): void {
    const visible = shown(field.type, value);
    if (self) self.fields[field.index] = value;
    else field.value = value;
    field.binding = this.bind(1, field.name, visible, "let");
    this.step("declare", node, visible, field.name);
  }

  writeItem(a: Arr, i: number, value: Value, node: Located, name: string): void {
    if (value instanceof Obj && a.of instanceof ClassType && !this.isInstance(value, a.of)) {
      this.at = node;
      this.fail("ArrayStoreException", this.classOf(value)?.fullName ?? "java.lang.Object");
    }
    a.items[i] = value;
    const visible = shown(a.of, value);
    this.itemWritten(a, i, visible);
    if (a.view) this.itemWritten(a.view, i, visible);
    this.step("assign", node, visible, name);
  }

  // ------------------------------------------------------------ changes

  /** Records a change of a list as a whole. */
  changed(o: Seq, isResized = true): void {
    if (isResized) {
      o.changes++;
      this.checkSize(o.items.length);
    }
    this.mutated(o);
    if (o.array) this.mutated(o.array);
    if (!o.origin) return;
    const { list, from, size } = o.origin;
    list.items.splice(from, size, ...o.items);
    this.changed(list, isResized);
    o.origin.size = o.items.length;
    o.origin.changes = list.changes;
  }

  appended(o: Seq): void {
    if (o.origin) return this.changed(o);
    o.changes++;
    this.checkSize(o.items.length);
    this.itemWritten(o, o.items.length - 1, o.items.at(-1)!);
  }

  shortened(o: Seq): void {
    if (o.origin) return this.changed(o);
    o.changes++;
    this.lengthWritten(o, o.items.length);
  }

  replaced(o: Seq, i: number): void {
    if (o.origin) return this.changed(o, false);
    this.itemWritten(o, i, o.items[i]);
    if (o.array) this.itemWritten(o.array, i, o.items[i]);
  }

  /** `entry` is given when only its value changed, or when it is a new last one. */
  tableChanged(o: MapObj | SetObj, entry?: Entry): void {
    this.checkSize(o.table.size);
    if (entry && o instanceof MapObj) this.entryWritten(o, entry.key, entry.value);
    else this.mutated(o);
    for (const v of o.family) if (v !== o) this.mutated(v);
  }

  isLinked(table: Table): boolean {
    return table instanceof LinkedTable && !table.byAccess;
  }

  /** The entries in the order the program sees. */
  entriesOf(table: Table): Entry[] {
    const entries = table.entries();
    this.tick(entries.length >> 2);
    if (table.isLoose && entries.length > 1) this.unstable = true;
    return entries;
  }

  /** The output can differ between runs of real Java. */
  leaveOpen(): void {
    this.unstable = true;
  }

  /** Reads something whose order does not reach the output. */
  settling<T>(read: () => T): T {
    const before = this.unstable;
    const result = read();
    this.unstable = before;
    return result;
  }

  private randomSource: RandomObj | null = null;

  /** Repeatable on purpose: the same program must always grade the same way. */
  randomness(): RandomObj {
    return (this.randomSource ??= seeded(42n));
  }

  /** A clock that only moves when it is read. */
  clock(): bigint {
    this.leaveOpen();
    return 1_700_000_000_000n + BigInt(++this.lastSerial);
  }

  // -------------------------------------------------------------- errors

  exception(type: string, message: string | null): Exc {
    const e = new Exc(lib(type), []);
    e.message = message === null ? null : new Str(message);
    return e;
  }

  fail(type: string, message: string | null = null): never {
    return this.throwNew(this.exception(type, message));
  }

  throwNew(e: Exc): never {
    if (this.at) this.step("throw", this.at, e);
    throw new Throw(e, this.at?.loc ?? undefined);
  }

  failIndex(i: number, length: number, node: Located): never {
    this.at = node;
    return this.fail("ArrayIndexOutOfBoundsException", `Index ${i} out of bounds for length ${length}`);
  }

  failCast(o: Value, to: Type): never {
    const from = this.classOf(o);
    const [a, b] = [from?.fullName ?? (o instanceof Arr ? this.arrayName(o.of) : "java.lang.Object"), to instanceof ClassType ? to.info.fullName : typeName(to)];
    const isOwn = (info: ClassInfo | null) => Boolean(info && !info.library);
    const [own, other] = [isOwn(from), isOwn(to instanceof ClassType ? to.info : null)];
    const [boot, app] = ["in module java.base of loader 'bootstrap'", "in unnamed module of loader 'app'"];
    const where = own === other ? `${a} and ${b} are ${own ? app : boot}` : `${a} is ${own ? app : boot}; ${b} is ${other ? app : boot}`;
    return this.fail("ClassCastException", `class ${a} cannot be cast to class ${b} (${where})`);
  }

  // -------------------------------------------------------------- values

  /** A text of the source code: equal ones are the same object. */
  intern(text: string): Str {
    let s = this.strings.get(text);
    if (!s) this.strings.set(text, (s = new Str(text)));
    return s;
  }

  str(text: string): Str {
    this.checkText(text.length);
    this.tick(text.length >> 6);
    return new Str(text);
  }

  concat(a: string, b: string, node: Located): Str {
    if (a.length + b.length > this.limits.text) this.at = node;
    return this.str(a + b);
  }

  /** Java keeps small numbers, so that \`==\` finds them equal. */
  box(kind: BoxKind, value: number | bigint | boolean): Box {
    const isSmall = typeof value === "boolean" || (kind === "Character" ? (value as number) < 128 : value >= -128 && value <= 127);
    if (!isSmall || kind === "Double" || kind === "Float") return new Box(kind, value);
    const key = `${kind}${value}`;
    let box = this.boxes.get(key);
    if (!box) this.boxes.set(key, (box = new Box(kind, value)));
    return box;
  }

  int(value: number): Box {
    return this.box("Integer", value);
  }

  classOf(v: Value): ClassInfo | null {
    if (v instanceof Str) return core.String;
    if (v instanceof Box) return core[v.kind];
    if (v instanceof Inst || v instanceof Seq || v instanceof MapObj || v instanceof SetObj || v instanceof Builder || v instanceof Fn || v instanceof Opt || v instanceof StreamObj || v instanceof MapView)
      return v.cls;
    if (v instanceof IterObj) return lib("Iterator");
    if (v instanceof Entry) return lib("Map").nested.get("Entry")!;
    if (v instanceof RandomObj) return lib("Random");
    if (v instanceof ClassObj) return lib("Class");
    return v instanceof CollectorObj ? lib("Collector") : null;
  }

  isInstance(v: Value, type: Type): boolean {
    if (v === null) return false;
    if (type instanceof ArrayType) {
      if (!(v instanceof Arr)) return false;
      return typeName(v.of) === typeName(type.of) || (type.of instanceof ClassType && (v.of instanceof ClassType ? v.of.info.extends(type.of.info) : v.of instanceof ArrayType && type.of.info === core.Object));
    }
    if (!(type instanceof ClassType)) return true;
    if (type.info === core.Object) return true;
    return this.classOf(v)?.extends(type.info) ?? false;
  }

  /** The text of a primitive value of this type. */
  primitiveText(v: Value, type: Type): string {
    if (type === CHAR) return String.fromCharCode(v as number);
    if (type === DOUBLE || type === FLOAT) return floatText(v as number, type === FLOAT);
    return String(v);
  }

  boxText({ kind, value }: Box): string {
    if (kind === "Character") return String.fromCharCode(value as number);
    return kind === "Double" || kind === "Float" ? floatText(value as number, kind === "Float") : String(value);
  }

  private readonly toStringMethod = core.Object.methods.find((m) => m.name === "toString")!;
  private readonly equalsMethod = core.Object.methods.find((m) => m.name === "equals")!;
  private readonly hashMethod = core.Object.methods.find((m) => m.name === "hashCode")!;
  private readonly compareMethod = core.Comparable.methods[0];

  /** `String.valueOf(v)`. */
  toText(v: Value): string {
    if (v === null || typeof v !== "object") return String(v);
    if (v instanceof Str) return v.value;
    if (v instanceof Box) return this.boxText(v);
    if (v instanceof Inst) {
      const own = this.implementation(v.cls, this.toStringMethod);
      if (own.body) {
        const text = this.invoke(own, v, []);
        return text === null ? "null" : (text as Str).value;
      }
    }
    return this.plainText(v as Obj);
  }

  /** The text that Java gives an object by itself. */
  plainText(v: Obj): string {
    this.tick();
    if (v instanceof Builder) return v.text;
    if (v instanceof Exc) {
      const message = this.implementation(v.cls, core.Throwable.methods.find((m) => m.name === "getMessage")!);
      const text = message.body ? (this.invoke(message, v, []) as Str | null) : v.message;
      return text ? `${v.cls.fullName}: ${text.value}` : v.cls.fullName;
    }
    if (v instanceof Inst && v.label) return v.label;
    if (v instanceof ClassObj) return v.name;
    if (v instanceof Opt) {
      const { name } = v.cls;
      return v.value === undefined ? `${name}.empty` : `${name}[${this.toText(v.value)}]`;
    }
    const inside = (open: string, close: string, parts: () => Iterable<string>, self: string): string => {
      if (this.showing.includes(v)) return self;
      this.showing.push(v);
      try {
        let out = open;
        let isFirst = true;
        for (const p of parts()) {
          out += (isFirst ? "" : ", ") + p;
          isFirst = false;
          this.checkText(out.length);
        }
        return out + close;
      } finally {
        this.showing.pop();
      }
    };
    const { toText } = this;
    const text = toText.bind(this);
    if (v instanceof Inst && v.cls.kind === "record")
      return inside(`${v.cls.name}[`, "]", () => v.cls.components.map((c) => `${c.name}=${text(shown(c.type, v.fields[c.index]))}`), "...");
    if (v instanceof Entry) return `${text(v.key)}=${text(v.value)}`;
    if (v instanceof MapObj)
      return inside("{", "}", () => this.entriesOf(v.table).map((e) => `${e.key === v ? "(this Map)" : text(e.key)}=${e.value === v ? "(this Map)" : text(e.value)}`), "(this Map)");
    if (v instanceof Seq || v instanceof SetObj || v instanceof MapView) {
      const items = this.itemsOf(v);
      return inside("[", "]", () => items.map((i) => (i === v ? "(this Collection)" : text(i))), "(this Collection)");
    }
    this.leaveOpen();
    const hash = this.identity(v).toString(16);
    if (v instanceof Arr) return `${this.arrayName(v.of)}@${hash}`;
    if (v instanceof Fn) return `${this.mainClass?.fullName ?? "Main"}$$Lambda@${hash}`;
    return `${this.classOf(v)?.fullName ?? "java.lang.Object"}@${hash}`;
  }

  private arrayName(of: Type): string {
    if (of instanceof ArrayType) return `[${this.arrayName(of.of)}`;
    return `[${arrayCodes.get(typeName(of)) ?? `L${of instanceof ClassType ? of.info.fullName : "java.lang.Object"};`}`;
  }

  private charLiteral(c: number): string {
    const names: Record<number, string> = { 9: "\\t", 10: "\\n", 13: "\\r", 0: "\\0", 39: "\\'", 92: "\\\\" };
    return `'${names[c] ?? String.fromCharCode(c)}'`;
  }

  /** A value the way it is written in a program, for the results of tests. */
  literal(v: Value, seen: Obj[] = []): string {
    this.tick();
    if (v instanceof Str) return JSON.stringify(v.value);
    if (v instanceof Box && v.kind === "Character") return this.charLiteral(v.value as number);
    if (v === null || !(v instanceof Obj) || v instanceof Box) return v instanceof Box ? this.boxText(v) : String(v);
    if (seen.includes(v)) return "...";
    let size = 0;
    const inner = (value: Value) => {
      const text = this.literal(value, [...seen, v]);
      this.checkText((size += text.length));
      return text;
    };
    if (v instanceof Arr) return `[${v.items.map((i) => inner(shown(v.of, i))).join(", ")}]`;
    if (v instanceof Seq || v instanceof SetObj || v instanceof MapView) return `[${this.itemsOf(v).map(inner).join(", ")}]`;
    if (v instanceof MapObj) return `{${v.table.entries().map((e) => `${inner(e.key)}=${inner(e.value)}`).join(", ")}}`;
    if (v instanceof Builder) return JSON.stringify(v.text);
    const isPlain = v instanceof Inst && !(v instanceof Exc) && !v.label && !this.implementation(v.cls, this.toStringMethod).body;
    if (!isPlain) return this.toText(v);
    const fields = v.cls.slots.map((f) => `${f.name}=${inner(shown(f.type, v.fields[f.index]))}`).join(", ");
    return v.cls.kind === "record" ? `${v.cls.name}[${fields}]` : `${v.cls.name}{${fields}}`;
  }

  /** Equal for values a test should accept as the same. */
  private exactKey(v: Value, seen: Obj[] = []): string {
    this.tick();
    if (v === null || !(v instanceof Obj)) return String(v);
    if (v instanceof Str) return JSON.stringify(v.value);
    if (v instanceof Box) return v.kind === "Character" ? `'${v.value}` : v.value === 0 && v.kind === "Double" ? "0.0" : this.boxText(v);
    if (seen.includes(v)) return "...";
    let size = 0;
    const inner = (value: Value) => {
      const text = this.exactKey(value, [...seen, v]);
      this.checkText((size += text.length));
      return text;
    };
    if (v instanceof Arr) return `array[${v.items.map((i) => inner(shown(v.of, i))).join()}]`;
    if (v instanceof Seq) {
      if (v.cls.name === "PriorityQueue") return `heap[${this.sorted(v.items, v.comparator).map(inner).join()}]`;
      return `${v.cls.extends(lib("List")) ? "list" : "queue"}[${v.items.map(inner).join()}]`;
    }
    const pairs = (entries: Entry[]) => entries.map((e) => `${inner(e.key)}=${inner(e.value)}`).sort().join();
    if (v instanceof SetObj || (v instanceof MapView && v.kind !== "values")) return `set[${this.itemsOf(v).map(inner).sort().join()}]`;
    if (v instanceof MapView) return `values[${this.itemsOf(v).map(inner).sort().join()}]`;
    if (v instanceof MapObj) return `map{${pairs(v.table.entries())}}`;
    if (v instanceof Entry) return `entry{${pairs([v])}}`;
    if (v instanceof Opt) return `${v.cls.name}[${v.value === undefined ? "" : inner(v.value)}]`;
    if (v instanceof Builder) return `builder${JSON.stringify(v.text)}`;
    if (v instanceof Exc) return `${v.cls.name}(${v.message ? inner(v.message) : ""})`;
    if (v instanceof Inst) return v.label ? `${v.cls.name}.${v.label}` : `${v.cls.name}{${v.cls.slots.map((f) => `${f.name}=${inner(shown(f.type, v.fields[f.index]))}`).join()}}`;
    return `${this.classOf(v)?.name}@${this.identity(v)}`;
  }

  // ---------------------------------------------------- equality and order

  identity(v: Obj): number {
    let n = this.serials.get(v);
    if (!n) this.serials.set(v, (n = ++this.lastSerial));
    return (Math.imul(n, 0x9e3779b1) >>> 4) | 0;
  }

  equals(a: Value, b: Value): boolean {
    this.tick();
    if (a === null || b === null || typeof a !== "object") return a === b;
    if (a instanceof Str) return b instanceof Str && a.value === b.value;
    if (a instanceof Box) return b instanceof Box && a.kind === b.kind && (typeof a.value === "number" ? compareFloats(a.value, b.value as number) === 0 : a.value === b.value);
    if (a instanceof Inst) {
      const own = this.implementation(a.cls, this.equalsMethod);
      if (own.body) return this.invoke(own, a, [b]) as boolean;
    }
    return this.plainEquals(a as Obj, b);
  }

  plainEquals(a: Obj, b: Value): boolean {
    if (a === b) return true;
    if (a instanceof Inst)
      return a.cls.kind === "record" && b instanceof Inst && b.cls === a.cls && a.cls.components.every((c) => this.equals(shown(c.type, a.fields[c.index]), shown(c.type, b.fields[c.index])));
    if (a instanceof Seq && b instanceof Seq) {
      const isList = (s: Seq) => s.cls.extends(lib("List"));
      if (!isList(a) || !isList(b)) return false;
      const [x, y] = [this.itemsOf(a), this.itemsOf(b)];
      return x.length === y.length && x.every((v, i) => this.equals(v, y[i]));
    }
    const isSet = (v: Value): v is SetObj | MapView => v instanceof SetObj || (v instanceof MapView && v.kind !== "values");
    if (isSet(a) && isSet(b)) {
      const items = this.quietItems(a);
      return items.length === this.quietItems(b).length && items.every((v) => this.contains(b, v));
    }
    if (a instanceof MapObj && b instanceof MapObj)
      return (
        a.table.size === b.table.size &&
        a.table.entries().every((e) => {
          const other = b.table.find(this, e.key);
          return other !== null && this.equals(e.value, other.value);
        })
      );
    if (a instanceof Entry && b instanceof Entry) return this.equals(a.key, b.key) && this.equals(a.value, b.value);
    if (a instanceof Opt && b instanceof Opt)
      return a.cls === b.cls && (a.value === undefined || b.value === undefined ? a.value === b.value : this.equals(a.value, b.value));
    return false;
  }

  /** `v.hashCode()`, or 0 for null. */
  hash(v: Value): number {
    this.tick();
    if (v === null) return 0;
    if (typeof v !== "object") return this.hashPrimitive("Integer", v);
    if (v instanceof Str) return (v.hash ??= hashText(v.value));
    if (v instanceof Box) return this.hashPrimitive(v.kind, v.value);
    if (v instanceof Inst) {
      const own = this.implementation(v.cls, this.hashMethod);
      if (own.body) return this.invoke(own, v, []) as number;
    }
    return this.plainHash(v as Obj);
  }

  hashPrimitive(kind: BoxKind, value: number | bigint | boolean): number {
    if (typeof value === "boolean") return value ? 1231 : 1237;
    if (typeof value === "bigint") return hashLong(value);
    if (kind === "Double") return hashLong(doubleBits(value));
    return kind === "Float" ? floatBits(value) : value;
  }

  plainHash(v: Obj): number {
    const list = (items: Value[], start: number) => items.reduce<number>((h, i) => (Math.imul(h, 31) + this.hash(i)) | 0, start);
    if (v instanceof Inst && v.cls.kind === "record") return list(v.cls.components.map((c) => shown(c.type, v.fields[c.index])), 0);
    if (v instanceof Seq && v.cls.extends(lib("List"))) return list(this.itemsOf(v), 1);
    if (v instanceof SetObj || (v instanceof MapView && v.kind !== "values")) return this.quietItems(v).reduce<number>((h, i) => (h + this.hash(i)) | 0, 0);
    if (v instanceof Entry) return this.hash(v.key) ^ this.hash(v.value);
    if (v instanceof MapObj) return v.table.entries().reduce((h, e) => (h + (this.hash(e.key) ^ this.hash(e.value))) | 0, 0);
    if (v instanceof Opt) return this.hash(v.value ?? null);
    this.isVague = true;
    return this.identity(v);
  }

  /** Compares two values; without a comparator by their natural order. */
  compare(comparator: Value, a: Value, b: Value): number {
    this.tick();
    if (comparator instanceof Fn) return comparator.run([a, b]) as number;
    if (a === null || b === null) return this.fail("NullPointerException", a === null ? 'Cannot invoke "java.lang.Comparable.compareTo(Object)" because "k1" is null' : null);
    if (a instanceof Str && b instanceof Str) return this.compareText(a.value, b.value);
    if (a instanceof Box && b instanceof Box && a.kind === b.kind) {
      if (typeof a.value === "number" && (a.kind === "Double" || a.kind === "Float")) return compareFloats(a.value, b.value as number);
      if (a.kind === "Character" || a.kind === "Byte" || a.kind === "Short") return (a.value as number) - (b.value as number);
      return a.value === b.value ? 0 : a.value < b.value ? -1 : 1;
    }
    if (a instanceof Inst && a.cls.extends(core.Comparable)) {
      const own = this.implementation(a.cls, this.compareMethod);
      if (own.body) return this.invoke(own, a, [b]) as number;
      if (a.label && b instanceof Inst && b.label) return a.ordinal - b.ordinal;
    }
    if (a instanceof Builder && b instanceof Builder) return this.compareText(a.text, b.text);
    const from = this.classOf(a);
    return from?.extends(core.Comparable) ? this.failCast(b, new ClassType(from)) : this.failCast(a, new ClassType(core.Comparable));
  }

  compareText(a: string, b: string): number {
    const length = Math.min(a.length, b.length);
    this.tick(length >> 4);
    for (let i = 0; i < length; i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i);
    return a.length - b.length;
  }

  /** Stable. Up to 31 elements it also compares in the order of Java's TimSort. */
  sorted(items: Value[], comparator: Value): Value[] {
    const order = (a: Value, b: Value) => this.compare(comparator, a, b);
    let a = [...items];
    const n = a.length;
    this.tick(n >> 2);
    if (n < 2) return a;
    if (n < 32) {
      let run = 2;
      if (order(a[1], a[0]) < 0) {
        while (run < n && order(a[run], a[run - 1]) < 0) run++;
        a = [...a.slice(0, run).reverse(), ...a.slice(run)];
      } else while (run < n && order(a[run], a[run - 1]) >= 0) run++;
      for (let i = run; i < n; i++) {
        const pivot = a[i];
        let [left, right] = [0, i];
        while (left < right) {
          const middle = (left + right) >>> 1;
          if (order(pivot, a[middle]) < 0) right = middle;
          else left = middle + 1;
        }
        a.copyWithin(left + 1, left, i);
        a[left] = pivot;
      }
      return a;
    }
    let spare = [...a];
    for (let width = 1; width < n; width *= 2) {
      for (let start = 0; start < n; start += 2 * width) {
        const middle = Math.min(start + width, n);
        const end = Math.min(start + 2 * width, n);
        for (let i = start, l = start, r = middle; i < end; i++) spare[i] = r >= end || (l < middle && order(a[r], a[l]) >= 0) ? a[l++] : a[r++];
      }
      [a, spare] = [spare, a];
    }
    return a;
  }

  /** For `super.toString()`, which must not come back to the method that calls it. */
  plainOrOwnText(v: Value): string {
    return v instanceof Inst ? this.plainText(v) : this.toText(v);
  }

  plainOrOwnEquals(a: Value, b: Value): boolean {
    return a instanceof Inst ? this.plainEquals(a, b) : this.equals(a, b);
  }

  plainOrOwnHash(v: Value): number {
    return v instanceof Inst ? this.plainHash(v) : this.hash(v);
  }

  // --------------------------------------------------------- collections

  /** Brings a `subList` up to date with the list it shows. */
  sync(o: Seq): Seq {
    const { origin } = o;
    if (!origin) return o;
    this.sync(origin.list);
    if (origin.changes !== origin.list.changes) this.fail("ConcurrentModificationException");
    o.items.splice(0, o.items.length, ...origin.list.items.slice(origin.from, origin.from + origin.size));
    return o;
  }

  /** The elements of a collection, without marking a loose order. */
  quietItems(v: Value): Value[] {
    if (v instanceof Seq) return this.sync(v).items;
    if (v instanceof SetObj) return v.table.entries().map((e) => e.key);
    if (v instanceof MapView) {
      const entries = v.map.table.entries();
      if (v.kind !== "entries") return entries.map((e) => (v.kind === "keys" ? e.key : e.value));
      for (const e of entries) e.owner = v.map;
      return entries;
    }
    if (v === null) return this.fail("NullPointerException");
    const out: Value[] = [];
    const walk = this.walk(v);
    while (walk.hasNext()) {
      this.tick();
      this.checkSize(out.push(walk.next()));
    }
    return out;
  }

  itemsOf(v: Value): Value[] {
    const items = this.quietItems(v);
    this.tick(items.length >> 2);
    const table = v instanceof SetObj ? v.table : v instanceof MapView ? v.map.table : null;
    if (table?.isLoose && items.length > 1) this.unstable = true;
    return items;
  }

  contains(o: Value, v: Value): boolean {
    if (o instanceof SetObj) return o.table.find(this, v) !== null;
    if (o instanceof MapView && o.kind === "keys") return o.map.table.find(this, v) !== null;
    const items = this.quietItems(o);
    return items.some((i) => (v === null ? i === null : this.equals(v, i)));
  }

  /** Walks through an array or a collection and notices when it changes meanwhile. */
  walk(v: Value): Walk {
    if (v instanceof Arr) {
      let i = 0;
      return { hasNext: () => i < v.items.length, next: () => v.items[i++] };
    }
    if (v instanceof IterObj) return v;
    if (v instanceof Seq) return this.walkSeq(v);
    if (v instanceof SetObj || v instanceof MapView) {
      const { table } = v instanceof SetObj ? v : v.map;
      const entries = [...this.entriesOf(table)];
      if (v instanceof MapView) for (const e of entries) e.owner = v.map;
      const pick = (e: Entry) => (v instanceof SetObj || v.kind === "keys" ? e.key : v.kind === "values" ? e.value : e);
      let { changes } = table;
      let i = 0;
      return {
        hasNext: () => i < entries.length,
        next: () => {
          if (table.changes !== changes) this.fail("ConcurrentModificationException");
          if (i >= entries.length) this.fail("NoSuchElementException");
          return pick(entries[i++]);
        },
        remove: () => {
          if (!i || !entries[i - 1]) this.fail("IllegalStateException");
          if (table.changes !== changes) this.fail("ConcurrentModificationException");
          table.remove(this, entries[i - 1].key);
          entries[i - 1] = null as never;
          ({ changes } = table);
          this.tableChanged(v instanceof SetObj ? v : v.map);
        },
      };
    }
    if (v instanceof Inst || v instanceof Fn) {
      const iterator = v.cls.extends(lib("Iterator")) ? v : this.callMethod(core.Iterable.methods.find((m) => m.name === "iterator")!, v, []);
      if (iterator === null) return this.fail("NullPointerException");
      if (!(iterator instanceof Inst)) return this.walk(iterator);
      const [hasNext, next] = ["hasNext", "next"].map((name) => lib("Iterator").methods.find((m) => m.name === name)!);
      return { hasNext: () => this.callMethod(hasNext, iterator, []) as boolean, next: () => this.callMethod(next, iterator, []) };
    }
    return this.fail("NullPointerException");
  }

  private walkSeq(v: Seq): Walk {
    this.sync(v);
    let { changes } = v;
    let i = 0;
    let canRemove = false;
    const check = () => {
      this.sync(v);
      if (v.changes !== changes) this.fail("ConcurrentModificationException");
    };
    const remove = () => {
      if (!canRemove) this.fail("IllegalStateException");
      check();
      canRemove = false;
      v.items.splice(--i, 1);
      this.changed(v);
      ({ changes } = v);
    };
    if (v.cls.name === "ArrayDeque") {
      // It only notices when the element it is about to give is gone.
      const { head } = v;
      let left = v.items.length;
      return {
        hasNext: () => left > 0,
        next: () => {
          if (!left) this.fail("NoSuchElementException");
          const at = i++ + head - v.head;
          if (at < 0 || at >= v.items.length) this.fail("ConcurrentModificationException");
          left--;
          canRemove = true;
          return v.items[at];
        },
        remove,
      };
    }
    const isIndexed = v.cls.name === "ArrayList" || v.cls.name === "Stack" || v.cls.name === "Vector";
    return {
      hasNext: () => (isIndexed ? i !== v.items.length : i < v.items.length),
      next: () => {
        check();
        if (i >= v.items.length) this.fail("NoSuchElementException");
        canRemove = true;
        return v.items[i++];
      },
      remove,
    };
  }

  // --------------------------------------------------------------- calls

  /** The method that runs when \`m\` is called on an object of this class. */
  implementation(cls: ClassInfo, m: MethodInfo): MethodInfo {
    let found = cls.table.get(m);
    if (found) return found;
    const wanted = inherited(m, cls).params;
    const all = [...methodsOf(cls)].filter((o) => o.name === m.name && !o.isStatic && !o.isAbstract && o.params.length === wanted.length && sameParameters(inherited(o, cls).params, wanted));
    found = all.find((o) => o.owner.kind !== "interface") ?? all.find((o) => all.every((other) => o.owner.extends(other.owner))) ?? all[0] ?? m;
    // Private methods are not inherited: a call of one means exactly that one.
    if (m.access === "private") found = m;
    cls.table.set(m, found);
    return found;
  }

  start(info: ClassInfo): void {
    const { at } = this;
    info.start?.();
    this.at = at;
  }

  invoke(m: MethodInfo, self: Value, args: Value[]): Value {
    if (m.quick) return m.quick(self as Inst | null, args);
    const node = this.at ?? m.node!;
    this.tick();
    const isConstructor = !m.node!.returns;
    const label = isConstructor ? `new ${m.owner.name}` : m.name;
    const isMain = m.name === "main" && m.owner === this.mainClass && this.frame === 0;
    return this.inCall(this.newScope(this.globals), label, node, () => {
      const f = new Frame(m.slots.size, self);
      if (self !== null && !m.owner.isImplicit && !isMain) this.bind(this.scope.id, "this", self, "this");
      for (let i = 0; i < args.length; i++) {
        f.locals[i] = args[i];
        if (!isMain) this.declareLocal(f, i, m.names[i], shown(m.params[i], args[i]), "param");
      }
      if (!isMain) this.step("call", node, undefined, label);
      m.body!(f);
      return f.result;
    });
  }

  /** Runs a lambda in the scope it was made in. */
  runLambda(scope: Scope, body: (call: Located) => Value): Value {
    const node = this.at ?? {};
    this.tick();
    return this.inCall(this.newScope(scope), "lambda", node, () => body(node));
  }

  /** Calls a method of an object that is not null. */
  callMethod(m: MethodInfo, self: Value, args: Value[], node: Located | null = this.at, text = "", isSuper = false): Value {
    let method = m;
    if (self instanceof Inst) {
      if (!isSuper) method = this.implementation(self.cls, m);
      if (method.body || method.quick) return this.invoke(method, self, args);
    } else if (self instanceof Fn) {
      if (m.isAbstract) {
        this.tick();
        return self.run(args);
      }
      if (m.body) return this.invoke(m, self, args);
    }
    return this.callNative(find(method, self), method, self, args, node, text);
  }

  callNative(native: NativeCode, m: MethodInfo, self: Value, args: Value[], node: Located | null, text: string): Value {
    this.didMutate = false;
    this.tick();
    this.wrapFunctions(m, args);
    const owner = self instanceof Inst && m.owner.kind === "interface" ? this.asFunction(m.owner, self) : self;
    const result = native(this, owner, args);
    this.at = node;
    if (this.didMutate) this.step("mutate", node!, m.returns === VOID ? undefined : shown(m.returns, result), text);
    return result;
  }

  /** Library code only knows function objects, so an object with a `compare` method becomes one. */
  private wrapFunctions(m: MethodInfo, args: Value[]): void {
    let known = functionParameters.get(m);
    if (!known) functionParameters.set(m, (known = m.params.map((p) => (p instanceof ClassType ? functionOf(p.info) : null))));
    known.forEach((fn, i) => {
      if (fn && args[i] instanceof Inst) args[i] = this.asFunction((m.params[i] as ClassType).info, args[i] as Inst);
    });
  }

  private asFunction(info: ClassInfo, o: Inst): Obj {
    const method = functionOf(info);
    return method && info.library && info !== core.Iterable && info !== core.Comparable ? new Fn(info, method, (args) => this.callMethod(method, o, args), o.cls.name) : o;
  }

  libraryStatic(m: MethodInfo): NativeCode {
    return find(m, null);
  }

  libraryConstructor(info: ClassInfo): NativeCode | null {
    return info.extends(core.Throwable) ? null : find(info.constructors[0], null, true);
  }

  libraryField(owner: ClassInfo, name: string): Constant | Obj {
    return constantOf(this, owner.name, name);
  }

  createNative(native: NativeCode | null, constructor: MethodInfo, args: Value[]): Value {
    const { owner } = constructor;
    this.tick();
    if (!native) {
      const e = new Exc(owner, []);
      this.fillException(e, constructor, args);
      return e;
    }
    this.wrapFunctions(constructor, args);
    // Constructors with different parameters have code of their own.
    return find(constructor, null, true)(this, null, args);
  }

  private fillException(e: Exc, constructor: MethodInfo, args: Value[]): void {
    constructor.params.forEach((p, i) => {
      const v = args[i];
      if (p instanceof ClassType && p.info === core.Throwable) {
        e.cause = v;
        if (args.length === 1) e.message = v === null ? null : new Str(this.toText(v));
      } else if (p instanceof ClassType && p.info === core.String) e.message = v as Str | null;
      else if (p instanceof ClassType) e.message = v === null ? new Str("null") : new Str(this.toText(v));
      else {
        const prefix = { StringIndexOutOfBoundsException: "String index", ArrayIndexOutOfBoundsException: "Array index" }[constructor.owner.name] ?? "Index";
        e.message = new Str(`${prefix} out of range: ${v}`);
      }
    });
  }

  /** Makes an object. `parent` is the constructor above an anonymous class. */
  create(info: ClassInfo, constructor: MethodInfo | null, args: Value[], around: Inst["around"], parent: MethodInfo | null, isMain = false): Inst {
    const fields = info.slots.map((f) => defaultOf(f.type));
    const o = info.extends(core.Throwable) ? new Exc(info, fields) : new Inst(info, fields);
    o.around = around;
    if (this.naming) {
      Object.assign(o, this.naming);
      this.naming = null;
    }
    if (isMain) this.main = o;
    this.construct(info, constructor, o, args, parent);
    this.didMutate = false;
    return o;
  }

  construct(info: ClassInfo, constructor: MethodInfo | null, self: Inst, args: Value[], parent: MethodInfo | null): void {
    if (info.library) {
      if (constructor && self instanceof Exc) this.fillException(self, constructor, args);
      return;
    }
    if (constructor) {
      this.invoke(constructor, self, args);
      return;
    }
    const up = info.parent!.info;
    const above = parent ?? up.constructors.find((c) => !c.params.length) ?? null;
    if (up !== core.Object && up !== core.Enum && up !== core.Record) this.construct(up, above, self, parent ? args : [], null);
    info.initialize?.(self);
  }
}
