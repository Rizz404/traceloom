import type { MachineScope } from "../machine";
import type { Runtime } from "./runtime";
import type { ClassInfo, MethodInfo, Type } from "./types";

/**
 * int, short, byte, char, float and double are numbers, long is a bigint. The compiler knows which
 * one it is. Where Java has an object, a `Box` keeps the type.
 */
export type Value = null | number | bigint | boolean | Obj;

/** Objects are wrappers and fields are numbered, so no name can reach a host prototype. */
export class Obj {
  /** Assigned when the trace first refers to the object; 0 means unrecorded. */
  id = 0;
}

/** Every text is an object of its own, because `==` tells two equal texts apart. */
export class Str extends Obj {
  hash?: number;
  constructor(readonly value: string) {
    super();
  }
}

export type BoxKind = "Integer" | "Long" | "Double" | "Float" | "Boolean" | "Character" | "Byte" | "Short";

export class Box extends Obj {
  constructor(
    readonly kind: BoxKind,
    readonly value: number | bigint | boolean,
  ) {
    super();
  }
}

export class Arr extends Obj {
  /** The list `Arrays.asList` made of it, which shares its items. */
  view: Seq | null = null;
  constructor(
    readonly of: Type,
    readonly items: Value[],
  ) {
    super();
  }
}

export class Scope implements MachineScope {
  captured = false;
  constructor(
    readonly id: number,
    readonly parent: Scope | null,
  ) {}
}

/** The local variables of a running method. */
export class Frame {
  locals: Value[];
  /** Trace bindings: 0 when not declared yet, negative when declared without a value. */
  ids: number[];
  /** The scope of each binding. */
  scopes: number[];
  result: Value = null;
  constructor(
    size: number,
    readonly self: Value,
  ) {
    this.locals = Array(size).fill(null);
    this.ids = Array(size).fill(0);
    this.scopes = Array(size).fill(0);
  }
}

/** An object of a class in the program, or an exception. */
export class Inst extends Obj {
  /** What the code of the class sees around it: captured variables, then the outer object. */
  around: Map<ClassInfo, { values: Value[]; outer: Value }> | null = null;
  /** For an enum constant. */
  label = "";
  ordinal = 0;
  constructor(
    readonly cls: ClassInfo,
    /** By `FieldInfo.index`. */
    readonly fields: Value[],
  ) {
    super();
  }
}

export class Exc extends Inst {
  message: Str | null = null;
  cause: Value = null;
}

/** A lambda, a method reference or a built-in function object. */
export class Fn extends Obj {
  constructor(
    readonly cls: ClassInfo,
    readonly method: MethodInfo,
    readonly run: (args: Value[]) => Value,
    readonly name = "lambda",
    readonly scope: Scope | null = null,
  ) {
    super();
  }
}

export class ClassObj extends Obj {
  constructor(
    readonly name: string,
    readonly simpleName: string,
  ) {
    super();
  }
}

export class Builder extends Obj {
  constructor(
    public text: string,
    readonly cls: ClassInfo,
  ) {
    super();
  }
}

/** Lists, queues and stacks. */
export class Seq extends Obj {
  /** Counts size changes, for ConcurrentModificationException. */
  changes = 0;
  /** `fixed` allows set, but not add and remove. */
  lock: "" | "fixed" | "all" = "";
  /** Made by `List.of`, which does not even look for null. */
  isStrict = false;
  /** Counts what was taken from the front, for the iterator of an ArrayDeque. */
  head = 0;
  /** For a PriorityQueue: null is the natural order. */
  comparator: Value = null;
  array: Arr | null = null;
  /** For a `subList`: the list it is a window of. */
  origin: { list: Seq; from: number; size: number; changes: number } | null = null;
  constructor(
    readonly cls: ClassInfo,
    readonly items: Value[],
  ) {
    super();
  }
}

export class Entry extends Obj {
  next: Entry | null = null;
  /** A pair on its own, such as `Map.entry`, cannot be changed. */
  isFixed = false;
  /** The map to update when the program sets the value. */
  owner: MapObj | null = null;
  constructor(
    readonly key: Value,
    public value: Value,
    readonly hash = 0,
  ) {
    super();
  }
}

/** Where a map or set keeps its entries. */
export interface Table {
  readonly size: number;
  changes: number;
  find(rt: Runtime, key: Value): Entry | null;
  /** Adds a key that is not there. `late` is how `merge` and the compute methods of a HashMap do it. */
  add(rt: Runtime, key: Value, value: Value, late?: boolean): Entry;
  remove(rt: Runtime, key: Value): Entry | null;
  clear(): void;
  /** Entries in the order a program sees. */
  entries(): Entry[];
  /** The order is not one Java promises, or even repeats. */
  readonly isLoose: boolean;
}

export class MapObj extends Obj {
  isLocked = false;
  /** Everything that shows the same table, such as `keySet()` and `headMap()`. */
  family: Obj[] = [this];
  constructor(
    readonly cls: ClassInfo,
    readonly table: Table,
  ) {
    super();
  }
}

export class SetObj extends Obj {
  isLocked = false;
  family: Obj[] = [this];
  constructor(
    readonly cls: ClassInfo,
    readonly table: Table,
  ) {
    super();
  }
}

/** What `keySet()`, `values()` and `entrySet()` return. */
export class MapView extends Obj {
  constructor(
    readonly map: MapObj,
    readonly kind: "keys" | "values" | "entries",
    readonly cls: ClassInfo,
  ) {
    super();
  }
}

export class IterObj extends Obj {
  constructor(
    readonly hasNext: () => boolean,
    readonly next: () => Value,
    readonly remove?: () => void,
  ) {
    super();
  }
}

export class Opt extends Obj {
  constructor(
    readonly cls: ClassInfo,
    /** Undefined when empty. */
    readonly value: Value | undefined,
  ) {
    super();
  }
}

export class StreamObj extends Obj {
  isUsed = false;
  constructor(
    readonly cls: ClassInfo,
    readonly items: Iterator<Value>,
  ) {
    super();
  }
}

export class CollectorObj extends Obj {
  constructor(
    readonly start: () => unknown,
    readonly add: (state: unknown, v: Value) => unknown,
    readonly finish: (state: unknown) => Value,
  ) {
    super();
  }
}

export class RandomObj extends Obj {
  constructor(public seed: bigint) {
    super();
  }
}

/** An exception on its way through the program. */
export class Throw {
  constructor(
    readonly value: Exc,
    readonly loc: { start: { line: number; column: number } } | undefined,
  ) {}
}
