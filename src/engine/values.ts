import type * as t from "@babel/types";
import type { Interpreter, Scope } from "./interpreter";

export type Primitive = undefined | null | boolean | number | string;
export type Value = Primitive | Obj;

/**
 * Every object of the learner's program is one of these wrappers, never a bare
 * host object, so no property lookup can reach a host prototype.
 */
export class Obj {
  /** Assigned when the trace first refers to the object; 0 means unrecorded. */
  id = 0;
  frozen = false;
  /** Name of a built-in shared between runs. Built-ins are always frozen. */
  builtin = "";
  props: Record<string, Value> = Object.create(null);
  constructor(public cls: Cls | null = null) {}
}

export class Arr extends Obj {
  constructor(public items: Value[]) {
    super();
  }
}

export class MapObj extends Obj {
  entries = new Map<Value, Value>();
}

export class SetObj extends Obj {
  values = new Set<Value>();
}

export class IterObj extends Obj {
  constructor(public iterator: Iterator<Value>) {
    super();
  }
}

export class ErrObj extends Obj {
  message = "";
}

export type FunctionNode =
  | t.FunctionDeclaration
  | t.FunctionExpression
  | t.ArrowFunctionExpression
  | t.ObjectMethod
  | t.ClassMethod;

export class Fn extends Obj {
  constructor(
    public name: string,
    readonly node: FunctionNode,
    readonly scope: Scope,
    /** The class the method belongs to: where `super` starts looking. */
    readonly home: Cls | null = null,
  ) {
    super();
  }
}

export type NativeRun = (rt: Interpreter, self: Value, args: Value[]) => Value;

export class Native extends Obj {
  frozen = true;
  construct?: NativeRun;
  /** Answers `value instanceof ThisNative`. */
  matches?: (value: Value) => boolean;
  constructor(
    readonly name: string,
    readonly run: NativeRun,
  ) {
    super();
    this.builtin = name;
  }
}

export class Cls extends Obj {
  methods = new Map<string, Fn>();
  getters = new Map<string, Fn>();
  setters = new Map<string, Fn>();
  constructor(
    public name: string,
    readonly parent: Cls | null,
    readonly node: t.Class | null,
    readonly scope: Scope | null,
  ) {
    super();
  }
}

export type Callable = Fn | Native | Cls;

export const isCallable = (v: Value): v is Callable =>
  v instanceof Fn || v instanceof Native || v instanceof Cls;

export function findInClass(
  cls: Cls | null,
  table: "methods" | "getters" | "setters",
  key: string,
): Fn | undefined {
  for (let c = cls; c; c = c.parent) {
    const found = c[table].get(key);
    if (found) return found;
  }
}

export const isSubclass = (cls: Cls | null, of: Cls): boolean => {
  for (let c = cls; c; c = c.parent) if (c === of) return true;
  return false;
};

/** An own `name`, or the name of the closest built-in error class. */
export function errorName(e: ErrObj): string {
  if ("name" in e.props) return String(e.props.name);
  for (let c = e.cls; c; c = c.parent) if (c.builtin) return c.builtin;
  return "Error";
}

export const errorText = (e: ErrObj): string =>
  e.message ? `${errorName(e)}: ${e.message}` : errorName(e);
