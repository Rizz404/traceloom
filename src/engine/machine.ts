import { EngineError, isHostOverflow, limit, type Located, type RunError } from "./errors";
import type { Language } from "./language";
import type { Change, HeapObject, ScopeKind, Snap, Step, StepKind, Trace } from "./trace";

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
  /** TypeScript when absent. */
  language?: Language;
  limits?: Partial<Limits>;
  /** False runs the program for its output only, which is faster. */
  trace?: boolean;
  /** An expression to evaluate after the program, reported in `trace.result`. Not for TypeScript. */
  result?: string;
  /** 1 and 2 go through what the language leaves unordered in other ways, such as the maps of Go. */
  order?: number;
}

/** An object the trace can refer to. The id is assigned on first sight; 0 means unrecorded. */
export interface HeapItem {
  id: number;
}

export interface MachineScope {
  readonly id: number;
  readonly parent: MachineScope | null;
  /** A closure was created inside, so the scope outlives its block. */
  captured: boolean;
}

/** What the interpreter of every language shares: the limits and the recording of the trace. */
export abstract class Machine<Value, Scope extends MachineScope> {
  protected abstract readonly language: Language;
  protected abstract scope: Scope;
  protected readonly limits: Limits;
  private readonly started = Date.now();
  private operations = 0;

  protected scopeSerial = 1;
  protected bindingSerial = 0;
  private objectSerial = 0;
  private frameSerial = 0;
  protected frame = 0;
  private depth = 0;
  /** Where errors raised by built-ins are reported. */
  protected at: Located | null = null;

  protected recording: boolean;
  private truncated = false;
  /** Counts steps also when they are not recorded. */
  private stepSerial = 0;
  protected changeCount = 0;
  private pending: Change[] = [];
  private unrecorded: HeapItem[] = [];
  protected didMutate = false;
  private readonly steps: Step[] = [];
  private readonly output: string[] = [];
  private outputSize = 0;
  private lineOpen = false;
  /** Set when the program shows something the real language does not promise, such as a random order. */
  protected unstable = false;
  protected result: Trace["result"];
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

  constructor(options: RunOptions) {
    this.limits = { ...defaultLimits, ...options.limits };
    this.recording = options.trace ?? true;
  }

  run(): Trace {
    const error = this.execute();
    const { language, steps, truncated, output, counts, result, unstable } = this;
    return {
      language,
      steps,
      truncated,
      output,
      counts,
      ...(result && { result }),
      ...(unstable && { unstable }),
      ...(error && { error }),
    };
  }

  private execute(): RunError | undefined {
    try {
      this.program();
    } catch (e) {
      if (e instanceof EngineError) return e.toRunError();
      if (isHostOverflow(e)) return this.depthError().toRunError();
      return this.uncaught(e);
    }
  }

  /** Parses and runs the whole program. */
  protected abstract program(): void;
  /** Describes an error the program did not catch, and throws again what is not one. */
  protected abstract uncaught(e: unknown): RunError;
  /** Turns a value into what the trace stores, with `refer` for objects. */
  protected abstract reference(value: Value | string): Snap;
  protected abstract describe(o: HeapItem): HeapObject;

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

  protected depthError(): EngineError {
    return new EngineError(
      "limit",
      "depth",
      "Too many nested calls. Check the base case of the recursion.",
      undefined,
      this.at?.loc?.start.line,
      this.at?.loc?.start.column,
    );
  }

  // ----------------------------------------------------------- recording

  protected change(c: Change): void {
    if (!this.recording) return;
    this.pending.push(c);
    this.changeCount++;
  }

  protected step(kind: StepKind, node: Located, value?: Value | string, name?: string): void {
    this.counts[kind]++;
    this.stepSerial++;
    this.didMutate = false;
    if (!this.recording) return;
    if (this.steps.length >= this.limits.steps || this.changeCount > this.limits.changes) {
      this.recording = false;
      this.truncated = true;
      this.pending = [];
      return;
    }
    const snap = value === undefined ? undefined : this.snap(value);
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

  /** Runs a statement that is only a call. It gets a step even when it changes nothing, so its line is never skipped. */
  callStatement(node: Located, body: () => void): void {
    const before = this.stepSerial;
    body();
    if (this.stepSerial === before) this.step("call", node);
  }

  /** Also records every object that becomes visible through the value. */
  protected snap(value: Value | string): Snap {
    if (!this.recording) return undefined;
    const snap = this.reference(value);
    this.recordNew();
    return snap;
  }

  private recordNew(): void {
    for (let o = this.unrecorded.pop(); o; o = this.unrecorded.pop())
      this.change({ op: "heap", object: this.describe(o) });
  }

  protected refer(o: HeapItem): Snap {
    if (!o.id) {
      o.id = ++this.objectSerial;
      this.unrecorded.push(o);
    }
    return { ref: o.id };
  }

  protected references(values: Iterable<Value>): Snap[] {
    const out = Array.from(values, (v) => this.reference(v));
    this.changeCount += out.length;
    return out;
  }

  mutated(o: HeapItem): void {
    this.didMutate = true;
    if (!o.id || !this.recording) return;
    const object = this.describe(o);
    this.recordNew();
    this.change({ op: "heap", object });
  }

  itemWritten(o: HeapItem, index: number, value: Value): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "item", id: o.id, index, value: this.snap(value) });
  }

  protected lengthWritten(o: HeapItem, length: number): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "length", id: o.id, length });
  }

  entryWritten(o: HeapItem, key: Value | string, value: Value): void {
    this.didMutate = true;
    if (o.id) this.change({ op: "entry", id: o.id, key: this.snap(key), value: this.snap(value) });
  }

  /** `open` leaves the line unfinished, so the next text continues it. */
  print(text: string, open = false): void {
    this.outputSize += text.length;
    const join = this.lineOpen;
    if ((!join && this.output.length >= this.limits.outputLines) || this.outputSize > this.limits.text)
      limit("output", "The program prints too much. Check when its loop stops.", this.at);
    if (text || join || !open) {
      if (join) this.output[this.output.length - 1] += text;
      else this.output.push(text);
      this.change({ op: "output", text, ...(join && { join }) });
      this.lineOpen = open;
    }
    this.step("output", this.at!, text);
  }

  // -------------------------------------------------------------- scopes

  protected inScope<T>(scope: Scope, kind: ScopeKind, name: string, body: () => T): T {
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

  protected enter(scope: Scope, kind: ScopeKind, name: string): void {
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

  protected exit(scope: Scope): void {
    this.change({ op: "exit", scope: scope.id, keep: scope.captured });
  }

  /** Runs the body of a call in a frame and scope of its own. */
  protected inCall<T>(scope: Scope, label: string, callNode: Located, body: () => T): T {
    if (this.depth >= this.limits.depth) throw this.depthError();
    const outerFrame = this.frame;
    const frame = ++this.frameSerial;
    this.depth++;
    this.frame = frame;
    this.change({
      op: "call",
      frame: { id: frame, name: label, line: callNode.loc?.start.line ?? 1, scope: scope.id },
    });
    try {
      return this.inScope(scope, "function", label, body);
    } finally {
      this.change({ op: "return", frame });
      this.frame = outerFrame;
      this.depth--;
      this.at = callNode;
    }
  }
}
