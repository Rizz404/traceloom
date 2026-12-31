import type { MachineScope } from "../machine";
import type { PythonInterpreter } from "./interpreter";
import type { FunctionCode } from "./parse";
import { SetTable } from "./set-table";

/** None is null, int is bigint and float is number. `undefined` always means "not given". */
export type Value = null | boolean | bigint | number | string | Obj;

/**
 * Every object of the learner's program is one of these wrappers and every attribute
 * lives in a Map, so no name can reach a host prototype.
 */
export class Obj {
  /** Assigned when the trace first refers to the object; 0 means unrecorded. */
  id = 0;
}

/** Equal Python values have the same key: 1, 1.0 and True share one. */
export type Key = null | number | bigint | string | Obj;

export class List extends Obj {
  constructor(public items: Value[]) {
    super();
  }
}

export class Tuple extends Obj {
  constructor(readonly items: Value[]) {
    super();
  }
}

export class Deque extends Obj {
  constructor(
    public items: Value[],
    readonly max: number | null,
  ) {
    super();
  }
}

export class Dict extends Obj {
  entries = new Map<Key, [Value, Value]>();
  constructor(
    readonly type: "dict" | "defaultdict" | "Counter" | "OrderedDict" = "dict",
    /** What a defaultdict calls for a missing key. */
    readonly factory: Value = null,
  ) {
    super();
  }
}

export class PySet extends Obj {
  values = new Map<Key, Value>();
  /** Keeps the order of CPython. Null once an element has a hash that differs between runs. */
  table: SetTable | null = new SetTable();
  constructor(readonly frozen = false) {
    super();
  }
}

export class Range extends Obj {
  readonly length: bigint;
  constructor(
    readonly start: bigint,
    readonly stop: bigint,
    readonly step: bigint,
  ) {
    super();
    const span = step > 0n ? stop - start : start - stop;
    const size = step > 0n ? step : -step;
    this.length = span > 0n ? (span + size - 1n) / size : 0n;
  }
}

/** What `keys()`, `values()` and `items()` return. */
export class View extends Obj {
  constructor(
    readonly dict: Dict,
    readonly type: "dict_keys" | "dict_values" | "dict_items",
  ) {
    super();
  }
}

export class Iter extends Obj {
  private running = false;
  constructor(
    readonly type: string,
    private readonly iterator: Iterator<Value>,
  ) {
    super();
  }

  next(rt: PythonInterpreter): Value | undefined {
    if (this.running) rt.fail("ValueError", "generator already executing");
    this.running = true;
    try {
      const next = this.iterator.next();
      return next.done ? undefined : next.value;
    } finally {
      this.running = false;
    }
  }
}

export interface Binding {
  id: number;
  kind: "let" | "param" | "function" | "class" | "import";
  value: Value;
}

export class Scope implements MachineScope {
  vars = new Map<string, Binding>();
  captured = false;
  /** The first argument of a method, for `super()`. */
  self?: Value;
  constructor(
    readonly id: number,
    readonly parent: Scope | null,
    readonly kind: "module" | "function" | "class" | "comprehension",
    readonly fn: Func | null = null,
  ) {}
}

export class Func extends Obj {
  /** The class the method belongs to: where `super()` starts looking. */
  home: Cls | null = null;
  constructor(
    readonly name: string,
    readonly code: FunctionCode,
    readonly scope: Scope,
    readonly defaults: Map<string, Value>,
  ) {
    super();
  }
}

export type NativeRun = (
  rt: PythonInterpreter,
  args: Value[],
  rest: Value[],
  named: Map<string, Value>,
) => Value;

export interface Signature {
  names: string[];
  /** Parameters that can also be given by name. */
  byName: Set<string>;
  required: number;
  /** Parameters from this index on can only be given by name. */
  keywordOnly: number;
  rest: boolean;
  keywords: boolean;
}

export class Native extends Obj {
  /** The type a method belongs to. Its object is passed as the first argument. */
  owner = "";
  members?: Map<string, Value>;
  constructor(
    readonly name: string,
    readonly signature: Signature,
    readonly run: NativeRun,
  ) {
    super();
  }
}

/** What `functools.cmp_to_key(fn)` wraps a value in. */
export class Ranked extends Obj {
  constructor(
    readonly value: Value,
    readonly compare: Value,
  ) {
    super();
  }
}

export class Bound extends Obj {
  constructor(
    readonly fn: Value,
    readonly self: Value,
  ) {
    super();
  }
}

export class Cls extends Obj {
  attrs = new Map<string, Value>();
  /** Creates a value of a built-in type. Those types are shared between runs and never change. */
  make?: Native;
  constructor(
    readonly name: string,
    readonly parent: Cls | null,
    readonly builtin = false,
  ) {
    super();
  }

  find(name: string): Value | undefined {
    for (let c: Cls | null = this; c; c = c.parent) {
      const found = c.attrs.get(name);
      if (found !== undefined) return found;
    }
  }

  extends(other: Cls): boolean {
    for (let c: Cls | null = this; c; c = c.parent) if (c === other) return true;
    return false;
  }
}

export class Inst extends Obj {
  attrs = new Map<string, Value>();
  constructor(readonly cls: Cls) {
    super();
  }
}

export class Exc extends Inst {
  constructor(
    cls: Cls,
    public args: Value[],
  ) {
    super(cls);
  }
}

export class Super extends Obj {
  constructor(
    readonly from: Cls | null,
    readonly self: Value,
  ) {
    super();
  }
}

/** `@property`, `@staticmethod` and `@classmethod`. */
export class Descriptor extends Obj {
  constructor(
    readonly type: "property" | "staticmethod" | "classmethod",
    readonly fn: Value,
    readonly setter: Value = null,
  ) {
    super();
  }
}

export class Module extends Obj {
  constructor(
    readonly name: string,
    readonly members: Map<string, Value>,
  ) {
    super();
  }
}

/** A type hint that exists at run time, such as `List[int]`. It does nothing. */
export class Hint extends Obj {
  constructor(readonly name: string) {
    super();
  }
}

/** The `a:b:c` of a subscript. It never leaves the subscript. */
export class Slice extends Obj {
  constructor(
    readonly from: Value,
    readonly to: Value,
    readonly step: Value,
  ) {
    super();
  }
}

/** An error the learner's program can catch. */
export class Throw {
  constructor(
    readonly value: Exc,
    readonly line: { start: { line: number; column: number } } | undefined,
  ) {}
}
