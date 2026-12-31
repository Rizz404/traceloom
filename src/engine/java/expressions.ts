import { type Located, unsupported } from "../errors";
import { type Code, Checker, defaultOf, type LocalVar, machineName, type Run, shown, signature, type Typed } from "./check";
import { packages, readType } from "./library";
import type { Block, ClassNode, Expr, Pattern } from "./parse";
import {
  argumentsOf,
  ArrayType,
  asSuper,
  attempt,
  BOOLEAN,
  boxed,
  BYTE,
  CHAR,
  type ClassInfo,
  ClassType,
  commonType,
  type Constant,
  converts,
  core,
  DOUBLE,
  erased,
  type FieldInfo,
  FLOAT,
  functionType,
  InferVar,
  INT,
  isIntegral,
  isNumeric,
  isObject,
  isReference,
  isString,
  isSubtype,
  LONG,
  mentionsOpen,
  type MethodInfo,
  NULL,
  objectType,
  type Phase,
  preview,
  Prim,
  readable,
  resolve,
  settle,
  SHORT,
  stringType,
  substitute,
  type Type,
  typeName,
  TypeVar,
  unboxed,
  UNKNOWN,
  upperOf,
  VOID,
  Wildcard,
  writable,
} from "./types";
import { long, toInt, toLong } from "./numbers";
import { Arr, Fn, Frame, type Inst, type Value } from "./values";

type Of<T extends Expr["type"]> = Extract<Expr, { type: T }>;

/** An argument of a call. Lambdas and what contains them wait until the parameter is known. */
type Argument = { node: Expr; value: Typed | null };

const compares = new Set(["==", "!=", "<", "<=", ">", ">="]);

/** `a op b` for two values of the same type. */
function operation(operator: string, type: Type, divides: () => never): ((a: never, b: never) => Value) | null {
  const isLong = type === LONG;
  const table: Record<string, (a: never, b: never) => Value> =
    type === INT
      ? {
          "+": (a: number, b: number) => (a + b) | 0,
          "-": (a: number, b: number) => (a - b) | 0,
          "*": (a: number, b: number) => Math.imul(a, b),
          "/": (a: number, b: number) => (b ? (a / b) | 0 : divides()),
          "%": (a: number, b: number) => (b ? (a % b) | 0 : divides()),
          "&": (a: number, b: number) => a & b,
          "|": (a: number, b: number) => a | b,
          "^": (a: number, b: number) => a ^ b,
          "<<": (a: number, b: number) => a << b,
          ">>": (a: number, b: number) => a >> b,
          ">>>": (a: number, b: number) => (a >>> b) | 0,
        }
      : isLong
        ? {
            "+": (a: bigint, b: bigint) => long(a + b),
            "-": (a: bigint, b: bigint) => long(a - b),
            "*": (a: bigint, b: bigint) => long(a * b),
            "/": (a: bigint, b: bigint) => (b ? long(a / b) : divides()),
            "%": (a: bigint, b: bigint) => (b ? a % b : divides()),
            "&": (a: bigint, b: bigint) => a & b,
            "|": (a: bigint, b: bigint) => a | b,
            "^": (a: bigint, b: bigint) => a ^ b,
            "<<": (a: bigint, b: number) => long(a << BigInt(b & 63)),
            ">>": (a: bigint, b: number) => a >> BigInt(b & 63),
            ">>>": (a: bigint, b: number) => long(BigInt.asUintN(64, a) >> BigInt(b & 63)),
          }
        : type === BOOLEAN
          ? {
              "&": (a: boolean, b: boolean) => a && b,
              "|": (a: boolean, b: boolean) => a || b,
              "^": (a: boolean, b: boolean) => a !== b,
            }
          : type === FLOAT
            ? {
                "+": (a: number, b: number) => Math.fround(a + b),
                "-": (a: number, b: number) => Math.fround(a - b),
                "*": (a: number, b: number) => Math.fround(a * b),
                "/": (a: number, b: number) => Math.fround(a / b),
                "%": (a: number, b: number) => Math.fround(a % b),
              }
            : {
                "+": (a: number, b: number) => a + b,
                "-": (a: number, b: number) => a - b,
                "*": (a: number, b: number) => a * b,
                "/": (a: number, b: number) => a / b,
                "%": (a: number, b: number) => a % b,
              };
  const order: Record<string, (a: never, b: never) => Value> = {
    "==": (a, b) => a === b,
    "!=": (a, b) => a !== b,
    "<": (a, b) => a < b,
    "<=": (a, b) => a <= b,
    ">": (a, b) => a > b,
    ">=": (a, b) => a >= b,
  };
  return (compares.has(operator) ? order : table)[operator] ?? null;
}

/** Changes a primitive to another type and drops what does not fit. */
export function narrow(from: Type, to: Type): ((v: Value) => Value) | null {
  if (from === to || from === BOOLEAN) return null;
  if (to === DOUBLE) return from === LONG ? (v) => Number(v) : null;
  if (to === FLOAT) return (v) => Math.fround(Number(v));
  const isFloat = from === DOUBLE || from === FLOAT;
  if (to === LONG) return isFloat ? (v) => toLong(v as number) : (v) => BigInt(v as number);
  const whole = isFloat ? (v: Value) => toInt(v as number) : from === LONG ? (v: Value) => Number(BigInt.asIntN(32, v as bigint)) : (v: Value) => v as number;
  if (to === INT) return whole;
  if (to === CHAR) return (v) => whole(v) & 0xffff;
  return to === BYTE ? (v) => (whole(v) << 24) >> 24 : (v) => (whole(v) << 16) >> 16;
}

/** Whether a message of Java names this type for a method that the library here only declares in Object. */
function overridesObject(info: ClassInfo, name: string): boolean {
  if (info.kind === "interface") return true;
  if (!["equals", "hashCode", "toString"].includes(name)) return false;
  if (info.kind !== "class") return true;
  if (info.extends(core.Throwable)) return name === "toString";
  if (!info.library || ["Object", "Number", "Random"].includes(info.name)) return false;
  return name === "toString" || !["StringBuilder", "ArrayDeque", "PriorityQueue", "Class"].includes(info.name);
}

export abstract class Expressions extends Checker {
  abstract lambdaBody(body: Block, code: Code): Run;
  abstract switchExpression(node: Of<"Switch">, target: Type | null): Typed;
  abstract anonymousClass(node: ClassNode, base: ClassType, at: Located): ClassInfo;

  /** A value whose type is final. */
  value(node: Expr, target: Type | null = null): Typed {
    return this.settled(this.expression(node, target));
  }

  /** A value for a place of a known type. */
  assigned(node: Expr, to: Type): Run {
    if (node.type === "ArrayInit") return this.arrayInit(node, to).run;
    const v = this.expression(node, to);
    const run = this.convert(v, to);
    settle(v.type);
    return run;
  }

  condition(node: Expr): Typed {
    const v = this.value(node, BOOLEAN);
    const run = this.convert(v, BOOLEAN);
    return { ...v, type: BOOLEAN, run };
  }

  protected expression(node: Expr, target: Type | null): Typed {
    switch (node.type) {
      case "Literal":
        return this.literal(node);
      case "Name":
        return this.name(node);
      case "Field":
        return this.field(node);
      case "Index":
        return this.index(node);
      case "Call":
        return this.call(node, target);
      case "Constructor":
        return this.fail(`call to ${node.which} must be the first statement in a constructor`, node);
      case "New":
        return this.new(node, target);
      case "NewArray":
        return this.newArray(node);
      case "ArrayInit":
        return this.fail("illegal initializer: an array type is needed here", node);
      case "Unary":
        return this.unary(node);
      case "Update":
        return this.update(node);
      case "Binary":
        return this.binary(node);
      case "Assign":
        return this.assignment(node);
      case "Conditional":
        return this.conditional(node, target);
      case "Cast":
        return this.cast(node);
      case "InstanceOf":
        return this.instanceOf(node);
      case "Lambda":
        return this.lambda(node, target);
      case "MethodRef":
        return this.methodRef(node, target);
      case "This":
        return this.this(node);
      case "Super":
        return this.fail("'.' expected", node);
      case "Switch":
        return this.switchExpression(node, target);
      case "Held":
        return node.code as Typed;
    }
  }

  private constant(node: Expr, type: Type, constant: Constant): Typed {
    const value = typeof constant === "string" ? this.rt.intern(constant) : constant;
    return { node, type, constant, run: () => value };
  }

  private literal(node: Of<"Literal">): Typed {
    if (node.kind === "null") return { node, type: NULL, run: () => null, source: "null" };
    const type = { int: INT, long: LONG, float: FLOAT, double: DOUBLE, char: CHAR, boolean: BOOLEAN, string: null }[node.kind];
    return this.constant(node, type ?? stringType(), node.value as Constant);
  }

  // --------------------------------------------------------------- names

  private name(node: Of<"Name">): Typed {
    const { name } = node;
    const v = this.findVariable(name);
    if (v) {
      if (!this.flow.isVoid && !this.flow.assigned.has(v)) this.fail(`variable ${name} might not have been initialized`, node);
      if (v.constant !== undefined) return this.constant(node, v.type, v.constant);
      return { node, type: v.type, run: this.access(v, node), source: name };
    }
    const found = this.fieldInScope(name, node);
    if (found) return found;
    if (this.findClass(name)) this.fail(`cannot find symbol: variable ${name}`, node);
    return this.unknown("variable", name, node);
  }

  /** A field of this class or of one around it, used by its name alone. */
  private fieldInScope(name: string, node: Expr): Typed | null {
    for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
      const field = this.findField(c, name);
      if (field) return this.fieldOf(node, field.isStatic ? null : this.selfOf(c, node, name), c.type, field);
    }
    return null;
  }

  /** The object of this class or of one around it. */
  selfOf(owner: ClassInfo, at: Expr, member: string | null): Typed {
    const run = this.selfRun(owner, at, member);
    return { node: at, type: owner.type, run, source: "this" };
  }

  private selfRun(owner: ClassInfo, at: Located, member: string | null): Run {
    const noStatic = () =>
      this.fail(member === null ? "non-static variable this cannot be referenced from a static context" : `non-static ${member} cannot be referenced from a static context`, at);
    if (owner.isImplicit) {
      // Records, enums and interfaces are static: they have no object around them.
      for (let c: ClassInfo | null = this.cls; c && c !== owner; c = c.outer) if (c.isStatic) noStatic();
      if (this.isStaticCode()) noStatic();
      const { rt } = this;
      return () => rt.main;
    }
    let run: Run = (f) => f.self;
    if (this.code.isStatic) noStatic();
    for (let c: ClassInfo | null = this.cls; c !== owner; c = c.outer) {
      if (!c || c.isStatic) return noStatic();
      const info = c;
      info.needsOuter = true;
      const inner = run;
      run = (f) => (inner(f) as Inst).around!.get(info)!.outer;
    }
    return run;
  }

  /** Whether a static method is around this code, also around a local class. */
  private isStaticCode(): boolean {
    for (let code: Code | null = this.code; code; ) {
      if (code.isStatic) return true;
      code = this.classCode.get(code.cls)?.code ?? null;
    }
    return false;
  }

  private this(node: Of<"This">): Typed {
    if (!node.of) {
      if (this.code.isStatic) this.fail("non-static variable this cannot be referenced from a static context", node);
      return this.selfOf(this.cls, node, null);
    }
    const info = this.findClass(node.of) ?? this.unknown("class", node.of, node);
    if (!this.isInside(this.cls, info)) this.fail(`not an enclosing class: ${node.of}`, node);
    return this.selfOf(info, node, null);
  }

  /** The class a name stands for, when no variable has that name. */
  private classNamed(node: Expr | null): ClassInfo | null {
    if (node?.type === "Name") {
      if (this.findVariable(node.name)) return null;
      for (let c: ClassInfo | null = this.cls; c; c = c.outer) if (this.findField(c, node.name)) return null;
      return this.typeVar(node.name) ? null : (this.findClass(node.name) ?? null);
    }
    if (node?.type !== "Field") return null;
    const outer = this.classNamed(node.object);
    if (outer) return outer.nested.get(node.name) ?? null;
    const name = this.pathOf(node);
    return name?.startsWith("java.") ? (packages.get(name.slice(0, name.lastIndexOf(".")))?.get(node.name) ?? null) : null;
  }

  /** `java.util.Arrays`, when the expression is only names. */
  private pathOf(node: Expr): string | null {
    if (node.type === "Name") return node.name;
    const outer = node.type === "Field" ? this.pathOf(node.object) : null;
    return outer && node.type === "Field" ? `${outer}.${node.name}` : null;
  }

  private fieldOf(node: Expr, object: Typed | null, from: Type, field: FieldInfo): Typed {
    const { rt } = this;
    const { owner, name, index } = field;
    if (!this.canUse(field)) this.fail(`${name} has private access in ${owner.name}`, node);
    if (field.constant !== undefined) return this.constant(node, field.type, field.constant);
    if (owner.library) {
      const value = rt.libraryField(owner, name);
      return typeof value === "object" ? { node, type: field.type, run: () => value, source: name } : this.constant(node, field.type, value);
    }
    const base = asSuper(from, owner);
    const type = readable(base ? substitute(field.type, argumentsOf(base)) : field.type);
    if (field.isStatic)
      return {
        node,
        type,
        run: () => {
          if (owner.start) rt.start(owner);
          return field.value;
        },
        source: `${owner.fullName}.${name}`,
      };
    if (!object) return this.fail(`non-static variable ${name} cannot be referenced from a static context`, node);
    const get = this.notNull(object, `Cannot read field "${name}"`, node);
    return { node, type, run: (f) => (get(f) as Inst).fields[index], source: object.source && `${object.source}.${name}` };
  }

  private field(node: Of<"Field">): Typed {
    const { name } = node;
    const info = this.classNamed(node.object);
    if (info) {
      const field = this.findField(info, name) ?? this.unknown("variable", name, node, info);
      if (!field.isStatic) this.fail(`non-static variable ${name} cannot be referenced from a static context`, node);
      return this.fieldOf(node, null, info.type, field);
    }
    const path = this.pathOf(node);
    if (path && /^javax?\./.test(path) && !this.findVariable(path.split(".")[0])) unsupported(path, node);
    const object = node.object.type === "Super" ? this.selfOf(this.cls, node.object, null) : this.value(node.object);
    return this.member(node, object);
  }

  private member(node: Of<"Field">, object: Typed): Typed {
    const { name } = node;
    const type = upperOf(object.type);
    if (type instanceof Prim) return this.fail(`${typeName(type)} cannot be dereferenced`, node);
    if (type instanceof ArrayType) {
      if (name !== "length") return this.fail(`cannot find symbol: variable ${name}`, node);
      const get = this.notNull(object, "Cannot read the array length", node);
      return { node, type: INT, run: (f) => (get(f) as Arr).items.length };
    }
    const { info } = type as ClassType;
    const field = this.findField(info, name);
    if (!field) {
      if (this.findMethods(info, name).length) this.fail(`cannot find symbol: variable ${name} (did you mean the method ${name}()?)`, node);
      return this.unknown("variable", name, node, info);
    }
    return this.fieldOf(node, object, type, field);
  }

  private arrayAt(node: Of<"Index">): { array: Typed; index: Run; of: Type; source?: string } {
    const array = this.value(node.object);
    const type = upperOf(array.type);
    if (!(type instanceof ArrayType)) return this.fail(`array required, but ${typeName(array.type)} found`, node);
    const i = this.value(node.index);
    const plain = unboxed(i.type);
    if (!converts(plain, INT)) this.incompatible(i.type, INT, node.index);
    const text = i.constant !== undefined ? String(i.constant) : (i.source ?? "...");
    return { array, index: this.coerce(i, INT), of: type.of, source: array.source && `${array.source}[${text}]` };
  }

  private index(node: Of<"Index">): Typed {
    const { rt } = this;
    const { array, index, of, source } = this.arrayAt(node);
    const get = this.notNull(array, `Cannot load from ${of instanceof Prim ? typeName(of) : "object"} array`, node);
    return {
      node,
      type: of,
      source,
      run: (f) => {
        const { items } = get(f) as Arr;
        const i = index(f) as number;
        if (i < 0 || i >= items.length) rt.failIndex(i, items.length, node);
        return items[i];
      },
    };
  }

  // ---------------------------------------------------------- operators

  private unary(node: Of<"Unary">): Typed {
    const { operator } = node;
    const v = this.value(node.value);
    const plain = unboxed(v.type);
    if (operator === "!") {
      if (plain !== BOOLEAN) this.badOperand(operator, v.type, node);
      const flows = this.flowsOf(v);
      const run = this.coerce(v, BOOLEAN);
      return {
        node,
        type: BOOLEAN,
        run: (f) => !run(f),
        ...(v.constant !== undefined && { constant: !v.constant }),
        flows: { yes: flows.no, no: flows.yes },
        ...(v.binds && { binds: { yes: v.binds.no, no: v.binds.yes } }),
      };
    }
    if (!isNumeric(plain) || (operator === "~" && !isIntegral(plain))) this.badOperand(operator, v.type, node);
    const type = plain === LONG || plain === DOUBLE || plain === FLOAT ? plain : INT;
    const run = this.coerce(v, type);
    const apply =
      operator === "+"
        ? (x: Value) => x
        : operator === "~"
          ? (x: Value) => (typeof x === "bigint" ? ~x : ~(x as number))
          : type === INT
            ? (x: Value) => -(x as number) | 0
            : (x: Value) => (typeof x === "bigint" ? long(-x) : -(x as number));
    if (v.constant !== undefined) return this.constant(node, type, apply(run(null as never)) as Constant);
    return { node, type, run: (f) => apply(run(f)) };
  }

  private badOperand(operator: string, type: Type, at: Located): never {
    return this.fail(`bad operand type ${typeName(type)} for unary operator '${operator}'`, at);
  }

  private binary(node: Of<"Binary">): Typed {
    const { operator } = node;
    if (operator === "&&" || operator === "||") return this.logical(node);
    // A long chain such as `"a" + b + c` would nest too deeply.
    const left = this.value(node.left);
    const right = this.value(node.right);
    return this.combine(node, operator, left, right);
  }

  private logical(node: Of<"Binary">): Typed {
    const isAnd = node.operator === "&&";
    const left = this.value(node.left);
    const first = this.flowsOf(left);
    this.flow = this.copyFlow(isAnd ? first.yes : first.no);
    const right = this.inside(() => this.value(node.right), (isAnd ? left.binds?.yes : left.binds?.no) ?? []);
    if (unboxed(left.type) !== BOOLEAN || unboxed(right.type) !== BOOLEAN) this.badOperands(node.operator, left.type, right.type, node);
    const second = this.flowsOf(right);
    const flows = isAnd ? { yes: second.yes, no: this.merge(first.no, second.no) } : { yes: this.merge(first.yes, second.yes), no: second.no };
    this.flow = this.merge(flows.yes, flows.no);
    const [a, b] = [this.coerce(left, BOOLEAN), this.coerce(right, BOOLEAN)];
    const known = left.constant !== undefined && right.constant !== undefined;
    const both = [...((isAnd ? left.binds?.yes : left.binds?.no) ?? []), ...((isAnd ? right.binds?.yes : right.binds?.no) ?? [])];
    return {
      node,
      type: BOOLEAN,
      run: isAnd ? (f) => a(f) && b(f) : (f) => a(f) || b(f),
      ...(known && { constant: isAnd ? left.constant && right.constant : left.constant || right.constant }),
      flows,
      ...(both.length && { binds: isAnd ? { yes: both, no: [] } : { yes: [], no: both } }),
    };
  }

  private badOperands(operator: string, a: Type, b: Type, at: Located): never {
    if (a === VOID || b === VOID) return this.fail("'void' type not allowed here", at);
    return this.fail(`bad operand types for binary operator '${operator}': ${typeName(a)} and ${typeName(b)}`, at);
  }

  private combine(node: Expr, operator: string, left: Typed, right: Typed): Typed {
    const { rt } = this;
    const bad = () => this.badOperands(operator, left.type, right.type, node);
    if (left.type === VOID || right.type === VOID) bad();
    if (operator === "+" && (isString(left.type) || isString(right.type))) {
      const [a, b] = [this.textRun(left), this.textRun(right)];
      if (left.constant !== undefined && right.constant !== undefined) return this.constant(node, stringType(), a(null as never) + b(null as never));
      return { node, type: stringType(), run: (f) => rt.concat(a(f), b(f), node) };
    }
    const [x, y] = [unboxed(left.type), unboxed(right.type)];
    const isEquality = operator === "==" || operator === "!=";
    if (isEquality && isReference(left.type) && isReference(right.type)) {
      const comparable = attempt(() => this.castable(left.type, right.type));
      if (!comparable) this.fail(`incomparable types: ${typeName(left.type)} and ${typeName(right.type)}`, node);
      const [a, b] = [left.run, right.run];
      const known = typeof left.constant === "string" && typeof right.constant === "string";
      const run: Run = operator === "==" ? (f) => a(f) === b(f) : (f) => a(f) !== b(f);
      return { node, type: BOOLEAN, run, ...(known && { constant: (left.constant === right.constant) === (operator === "==") }) };
    }
    const isShift = ["<<", ">>", ">>>"].includes(operator);
    let type: Type;
    if (x === BOOLEAN && y === BOOLEAN && (isEquality || "&|^".includes(operator))) type = BOOLEAN;
    else if (!isNumeric(x) || !isNumeric(y) || (("&|^".includes(operator) || isShift) && (!isIntegral(x) || !isIntegral(y)))) return bad();
    else type = isShift ? this.promoted(x, INT) : this.promoted(x, y);
    const a = this.coerce(left, type);
    const amount = isShift && y === LONG ? this.coerce(right, LONG) : null;
    const b: Run = amount ? (f) => Number((amount(f) as bigint) & 63n) : this.coerce(right, isShift ? INT : type);
    const apply = operation(operator, type, () => {
      rt.position = node;
      return rt.fail("ArithmeticException", "/ by zero");
    }) as ((a: Value, b: Value) => Value) | null;
    if (!apply) return bad();
    const result = compares.has(operator) ? BOOLEAN : type;
    if (left.constant !== undefined && right.constant !== undefined && !(isIntegral(type) && "/%".includes(operator) && !Number(right.constant)))
      return this.constant(node, result, apply(a(null as never), b(null as never)) as Constant);
    return { node, type: result, run: (f) => apply(a(f), b(f)) };
  }

  protected promoted(a: Type, b: Type): Type {
    for (const t of [DOUBLE, FLOAT, LONG]) if (a === t || b === t) return t;
    return INT;
  }

  /** The text of a value, as `+` adds it to a String. */
  textRun(v: Typed): (f: Frame) => string {
    const { rt } = this;
    const { run, type } = v;
    if (type === VOID) this.fail("'void' type not allowed here", v.node);
    if (!(type instanceof Prim) || type === NULL) return (f) => rt.toText(run(f));
    return (f) => rt.primitiveText(run(f), type);
  }

  private conditional(node: Of<"Conditional">, target: Type | null): Typed {
    const { rt } = this;
    const test = this.condition(node.test);
    const { yes, no } = this.flowsOf(test);
    this.flow = this.copyFlow(yes);
    const then = this.inside(() => this.expression(node.then, target), test.binds?.yes);
    const after = this.flow;
    this.flow = this.copyFlow(no);
    const otherwise = this.inside(() => this.expression(node.otherwise, target), test.binds?.no);
    this.flow = this.merge(after, this.flow);
    if (then.type === VOID || otherwise.type === VOID) this.fail("'void' type not allowed here", node);
    const type = this.branchType([then, otherwise], target, "bad type in conditional expression");
    const [a, b] = [this.convert(then, type), this.convert(otherwise, type)];
    const choose = test.run;
    if (test.constant !== undefined && then.constant !== undefined && otherwise.constant !== undefined) {
      const picked = test.constant ? a(null as never) : b(null as never);
      return this.constant(node, type, isString(type) ? ((test.constant ? then : otherwise).constant as Constant) : (picked as Constant));
    }
    return {
      node,
      type,
      run: (f) => {
        const result = choose(f) as boolean;
        rt.step("condition", node.test, result);
        return (result ? a : b)(f);
      },
    };
  }

  /** The type of an expression with several results. */
  protected branchType(values: Typed[], target: Type | null, message: string): Type {
    const plain = values.map((v) => unboxed(preview(v.type)));
    const all = values.map((v) => v.type);
    if (all.every((t) => t !== NULL) && plain.every((t) => t === BOOLEAN)) return BOOLEAN;
    if (all.every((t) => t !== NULL) && plain.every(isNumeric)) {
      const [first] = plain;
      if (plain.every((t) => t === first)) return all.every((t) => t instanceof Prim) || !target || !isReference(target) ? first : settle(all[0]);
      // A constant takes the smaller type of the others, as in `flag ? 'a' : 0`.
      for (const t of [BYTE, SHORT, CHAR])
        if (plain.includes(t) && values.every((v, i) => plain[i] === t || this.fits(v, t) || (t === SHORT && plain[i] === BYTE))) return t;
      return plain.reduce((a, b) => this.promoted(a, b));
    }
    if (target && isReference(target) && !(target instanceof InferVar)) {
      for (const v of values) if (!converts(v.type, target)) this.fail(`incompatible types: ${message}: ${typeName(settle(v.type))} cannot be converted to ${typeName(settle(target))}`, v.node);
      return target;
    }
    if (target instanceof Prim)
      for (const v of values) if (!converts(settle(v.type), target)) this.fail(`incompatible types: ${message}: ${typeName(v.type)} cannot be converted to ${typeName(target)}`, v.node);
    return commonType(all.map(settle));
  }

  // --------------------------------------------------------- assignment

  private assignment(node: Of<"Assign">): Typed {
    const { target, operator } = node;
    if (operator === "=")
      return this.store(node, target, false, (type) => {
        const run = this.assigned(node.value, type);
        return { run: (f) => run(f), constant: undefined };
      });
    const own = operator.slice(0, -1);
    return this.store(node, target, true, (type, old) => {
      const right = this.value(node.value);
      if (own === "+" && isString(type)) return { run: this.combine(node, own, old, right).run };
      const result = this.combine(node, own, old, right);
      const plain = unboxed(type);
      if (!isReference(result.type) && plain instanceof Prim && plain !== NULL && (plain === BOOLEAN) === (result.type === BOOLEAN)) {
        const cut = narrow(result.type, plain);
        const run: Run = cut ? (f) => cut(result.run(f)) : result.run;
        return { run: isReference(type) ? this.boxing(run, plain) : run };
      }
      return this.incompatible(result.type, type, node.value);
    });
  }

  private update(node: Of<"Update">): Typed {
    const { operator, prefix, target } = node;
    if (!["Name", "Field", "Index"].includes(target.type)) this.fail("unexpected type: a variable is required here, but a value was found", target);
    return this.store(
      node,
      target,
      true,
      (type, old) => {
        const plain = unboxed(type);
        if (!isNumeric(plain)) this.badOperand(operator, type, node);
        const get = this.coerce(old, plain);
        const by = operator === "++" ? 1 : -1;
        const cut = narrow(INT, plain);
        const add: (v: Value) => Value =
          plain === LONG
            ? (v) => long((v as bigint) + BigInt(by))
            : plain === DOUBLE || plain === FLOAT
              ? (v) => narrow(DOUBLE, plain)?.((v as number) + by) ?? (v as number) + by
              : (v) => (cut ? cut((v as number) + by) : ((v as number) + by) | 0);
        const run: Run = (f) => add(get(f));
        return { run: isReference(type) ? this.boxing(run, plain) : run };
      },
      prefix,
    );
  }

  /**
   * Writes to a variable, a field or an array element. The object and the index are evaluated once;
   * \`old\` reads what is there now.
   */
  private store(
    node: Expr,
    target: Expr,
    needsOld: boolean,
    compute: (type: Type, old: Typed) => { run: Run },
    givesNew = true,
  ): Typed {
    const { rt } = this;
    const held = this.code.slots.size;
    // The old value waits in a slot of its own, because calls can nest.
    if (needsOld) this.code.slots.size++;
    const old = (type: Type, source?: string): Typed => ({ node: target, type, run: (f) => f.locals[held], source });

    if (target.type === "Name") {
      const v = this.findVariable(target.name);
      if (v) return this.storeLocal(node, target, v, needsOld, compute, givesNew, held, old);
    }
    if (target.type === "Index") {
      const { array, index, of, source } = this.arrayAt(target);
      const { run } = compute(of, old(of, source));
      const name = rt.text(target);
      const word = of instanceof Prim ? typeName(of) : "object";
      const [cannotLoad, cannotStore] = [`Cannot load from ${word} array`, `Cannot store to ${word} array`].map((m) => m + this.nullReason(array));
      const getArray = array.run;
      return {
        node,
        type: of,
        run: (f) => {
          const a = getArray(f) as Arr | null;
          const i = index(f) as number;
          const check = (message: string) => {
            rt.position = target;
            if (!a) rt.fail("NullPointerException", message);
            else if (i < 0 || i >= a.items.length) rt.failIndex(i, a.items.length, target);
          };
          let before: Value = null;
          if (needsOld) {
            check(cannotLoad);
            f.locals[held] = before = a!.items[i];
          }
          const v = run(f);
          if (!needsOld) check(cannotStore);
          rt.writeItem(a!, i, v, node, name);
          return givesNew ? v : before;
        },
      };
    }

    const place = this.fieldPlace(target);
    const { field, object, type } = place;
    if (field.isFinal && !this.canInitialize(field, target)) this.fail(`cannot assign a value to final variable ${field.name}`, node);
    const { run } = compute(type, old(type, place.source));
    const isOwn = target.type === "Name" && !field.isStatic && !field.owner.isImplicit;
    const name = isOwn ? `this.${field.name}` : rt.text(target);
    const { owner, index } = field;
    if (field.isStatic)
      return {
        node,
        type,
        run: (f) => {
          if (owner.start) rt.start(owner);
          const before = field.value;
          if (needsOld) f.locals[held] = before;
          const v = run(f);
          rt.writeStatic(field, v, node, name);
          return givesNew ? v : before;
        },
      };
    const get = object!.run;
    const [cannotRead, cannotAssign] = [`Cannot read field "${field.name}"`, `Cannot assign field "${field.name}"`].map((m) => m + this.nullReason(object!));
    return {
      node,
      type,
      run: (f) => {
        const o = get(f) as Inst | null;
        const check = (message: string) => {
          if (o) return;
          rt.position = target;
          rt.fail("NullPointerException", message);
        };
        let before: Value = null;
        if (needsOld) {
          check(cannotRead);
          f.locals[held] = before = o!.fields[index];
        }
        const v = run(f);
        check(cannotAssign);
        rt.writeField(o!, field, v, node, name);
        return givesNew ? v : before;
      },
    };
  }

  private storeLocal(
    node: Expr,
    target: Of<"Name">,
    v: LocalVar,
    needsOld: boolean,
    compute: (type: Type, old: Typed) => { run: Run },
    givesNew: boolean,
    held: number,
    old: (type: Type, source?: string) => Typed,
  ): Typed {
    const { rt } = this;
    const { name, type, slot } = v;
    if (needsOld && !this.flow.isVoid && !this.flow.assigned.has(v)) this.fail(`variable ${name} might not have been initialized`, target);
    const { run } = compute(type, old(type, name));
    const isFirst = !this.flow.touched.has(v) && v.loops === this.code.loops;
    if (v.isFinal && !isFirst)
      this.fail(
        this.flow.assigned.has(v) || needsOld ? `cannot assign a value to final variable ${name}` : `variable ${name} might already have been assigned`,
        node,
      );
    if (!isFirst) v.isChanged = true;
    this.initialized(v);
    if (v.owner !== this.code) {
      v.isChanged = true;
      this.access(v, target);
      return { node, type, run: () => null };
    }
    return {
      node,
      type,
      run: (f) => {
        const before = f.locals[slot];
        if (needsOld) f.locals[held] = before;
        const value = run(f);
        f.locals[slot] = value;
        rt.assignLocal(f, slot, name, shown(type, value), node);
        return givesNew ? value : before;
      },
    };
  }

  /** Final fields get their value in the constructor or an initializer of their class. */
  protected abstract canInitialize(field: FieldInfo, target: Expr): boolean;

  private fieldPlace(target: Expr): { field: FieldInfo; object: Typed | null; type: Type; source?: string } {
    const typed = (field: FieldInfo, object: Typed | null, from: Type) => {
      if (!this.canUse(field)) this.fail(`${field.name} has private access in ${field.owner.name}`, target);
      if (!field.isStatic && !object) this.fail(`non-static variable ${field.name} cannot be referenced from a static context`, target);
      const base = asSuper(from, field.owner);
      const type = writable(base ? substitute(field.type, argumentsOf(base)) : field.type);
      const source = field.isStatic ? `${field.owner.fullName}.${field.name}` : object?.source && `${object.source}.${field.name}`;
      return { field, object, type, source };
    };
    if (target.type === "Name") {
      for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
        const field = this.findField(c, target.name);
        if (field) return typed(field, field.isStatic ? null : this.selfOf(c, target, `variable ${target.name}`), c.type);
      }
      return this.unknown("variable", target.name, target);
    }
    if (target.type !== "Field") return this.fail("unexpected type: a variable is required here, but a value was found", target);
    const info = this.classNamed(target.object);
    if (info) return typed(this.findField(info, target.name) ?? this.unknown("variable", target.name, target, info), null, info.type);
    const object = target.object.type === "Super" ? this.selfOf(this.cls, target.object, null) : this.value(target.object);
    const type = upperOf(object.type);
    if (type instanceof ArrayType && target.name === "length") return this.fail("cannot assign a value to final variable length", target);
    if (!(type instanceof ClassType)) return this.fail(`${typeName(type)} cannot be dereferenced`, target);
    return typed(this.findField(type.info, target.name) ?? this.unknown("variable", target.name, target, type.info), object, type);
  }

  // -------------------------------------------------------------- casts

  /** Whether a value of one reference type could also be of the other. */
  private castable(from: Type, to: Type): boolean {
    const [a, b] = [erased(from), erased(to)];
    if (isSubtype(a, b) || isSubtype(b, a)) return true;
    if (a instanceof ArrayType && b instanceof ArrayType) return isReference(a.of) && isReference(b.of) && this.castable(a.of, b.of);
    if (!(a instanceof ClassType && b instanceof ClassType)) return false;
    const open = (x: ClassInfo, y: ClassInfo) => x.kind === "interface" && !y.isFinal && y.kind !== "record" && y.kind !== "enum";
    return open(a.info, b.info) || open(b.info, a.info);
  }

  private cast(node: Of<"Cast">): Typed {
    const to = readType(node.to, this.names);
    const v = this.value(node.value, isReference(to) ? to : null);
    const from = v.type;
    if (from === VOID) this.incompatible(from, to, node);
    if (!isReference(to)) {
      const plain = isReference(from) ? (isObject(upperOf(from)) || !(unboxed(from) instanceof Prim) ? to : unboxed(from)) : from;
      const isDown = isReference(from) && !(unboxed(from) instanceof Prim);
      if (isDown && !this.castable(from, boxed(to))) this.incompatible(from, to, node);
      if (!isDown && (plain === BOOLEAN) !== (to === BOOLEAN)) this.incompatible(from, to, node);
      if (isReference(from) && !isDown && !converts(plain, to)) this.incompatible(from, to, node);
      const checked = isDown ? this.checkedCast(v, boxed(to), node) : v;
      const get = isReference(from) ? this.coerce({ ...checked, type: boxed(plain) }, plain) : v.run;
      const change = narrow(plain, to);
      if (v.constant !== undefined && !isReference(from)) return this.constant(node, to, (change ? change(v.constant as Value) : v.constant) as Constant);
      return { node, type: to, run: change ? (f) => change(get(f)) : get };
    }
    if (!isReference(from)) {
      if (!converts(from, to) && !this.fits(v, to)) this.incompatible(from, to, node);
      return { node, type: to, run: this.convert(v, to) };
    }
    if (from !== NULL && !this.castable(from, to)) this.incompatible(from, to, node);
    if (attempt(() => isSubtype(from, erased(to)))) return { ...v, node, type: to };
    return { ...this.checkedCast(v, to, node), type: to };
  }

  private checkedCast(v: Typed, to: Type, node: Expr): Typed {
    const { rt } = this;
    const wanted = erased(to);
    const { run } = v;
    return {
      ...v,
      node,
      run: (f) => {
        const o = run(f);
        if (o !== null && !rt.isInstance(o, wanted)) {
          rt.position = node;
          rt.failCast(o, wanted);
        }
        return o;
      },
    };
  }

  private instanceOf(node: Of<"InstanceOf">): Typed {
    const v = this.value(node.value);
    if (!isReference(v.type)) this.fail(`unexpected type: a reference is required here, but ${typeName(v.type)} was found`, node.value);
    const binds: LocalVar[] = [];
    const test = this.pattern(node.pattern, v.type, binds);
    const { run } = v;
    const flows = { yes: this.copyFlow(this.flow), no: this.flow };
    for (const b of binds) for (const set of [flows.yes.assigned, flows.yes.touched]) set.add(b);
    return { node, type: BOOLEAN, run: (f) => test(f, run(f)), flows, ...(binds.length && { binds: { yes: binds, no: [] } }) };
  }

  /** Tests a value against a pattern and fills its variables. */
  pattern(p: Pattern, from: Type, binds: LocalVar[]): (f: Frame, v: Value) => boolean {
    const { rt } = this;
    const type = p.of ? this.patternType(p, from) : from;
    let variable: LocalVar | null = null;
    if (p.name && p.name !== "_") {
      if (binds.some((b) => b.name === p.name)) this.fail(`variable ${p.name} is already defined`, p);
      variable = this.createVariable(p.name, type, p);
      binds.push(variable);
    }
    const isTotal = !p.of;
    const wanted = erased(type);
    let parts: ((f: Frame, v: Value) => boolean)[] = [];
    if (p.parts) {
      const { info } = wanted as ClassType;
      if (info.kind !== "record") this.fail(`deconstruction patterns can only be applied to records, ${info.name} is not a record`, p);
      if (p.parts.length !== info.components.length) this.fail(`incorrect number of nested patterns: ${info.name} has ${info.components.length}`, p);
      const map = argumentsOf(asSuper(type, info)!);
      parts = p.parts.map((part, i) => {
        const field = info.components[i];
        const own = readable(substitute(field.type, map));
        if (part.of && !isReference(own) && readType(part.of, this.names) !== own) this.incompatible(own, readType(part.of, this.names), part);
        const inner = this.pattern(isReference(own) ? part : { ...part, of: null }, own, binds);
        return (f, v) => inner(f, (v as Inst).fields[field.index]);
      });
    }
    return (f, v) => {
      if (!isTotal && (v === null || !rt.isInstance(v, wanted))) return false;
      if (variable) {
        f.locals[variable.slot] = v;
        rt.declareLocal(f, variable.slot, variable.name, shown(type, v));
      }
      return parts.every((part) => part(f, v));
    };
  }

  private patternType(p: Pattern, from: Type): Type {
    const type = readType(p.of!, this.names);
    if (!isReference(type)) this.incompatible(from, type, p);
    if (!this.castable(from, type)) this.incompatible(from, type, p);
    // `instanceof Box b` on a `Shape<T>` keeps the arguments it can know.
    if (type instanceof ClassType && type.info.params.length && !type.args.length) {
      const vars = type.info.params.map((q) => new InferVar(q));
      const open = new ClassType(type.info, vars);
      const upper = upperOf(from);
      if (upper instanceof ClassType) {
        const base = asSuper(open, upper.info);
        if (base && upper.args.length) isSubtype(base, upper);
      }
      return new ClassType(type.info, vars.map((v) => (v.isOpen ? new Wildcard("any", null) : resolve(v))));
    }
    return type;
  }

  // ------------------------------------------------------------- arrays

  private newArray(node: Of<"NewArray">): Typed {
    const { rt } = this;
    const type = readType(node.of, this.names) as ArrayType;
    if (node.init) return { ...this.arrayInit(node.init as Of<"ArrayInit">, type), node };
    const element = readType({ ...node.of, dims: 0 }, this.names);
    if (element instanceof TypeVar || (element instanceof ClassType && element.args.some((a) => !(a instanceof Wildcard && a.kind === "any")))) this.fail("generic array creation", node);
    const sizes = node.sizes.map((s) => {
      const v = this.value(s);
      if (!converts(unboxed(v.type), INT)) this.incompatible(v.type, INT, s);
      return this.coerce(v, INT);
    });
    const build = (counts: number[], of: Type): Arr => {
      const [count, ...rest] = counts;
      const inner = of instanceof ArrayType && rest.length ? () => build(rest, of.of) : null;
      const empty = defaultOf(of);
      return new Arr(of, Array.from({ length: count }, inner ?? (() => empty)));
    };
    return {
      node,
      type,
      run: (f) => {
        const counts = sizes.map((s) => s(f) as number);
        rt.position = node;
        for (const c of counts) if (c < 0) rt.fail("NegativeArraySizeException", String(c));
        let total = 1;
        for (const c of counts) {
          total *= c;
          rt.checkSize(c);
          rt.tick(total >> 2);
        }
        return build(counts, type.of);
      },
    };
  }

  private arrayInit(node: Of<"ArrayInit">, type: Type): Typed {
    const { rt } = this;
    if (!(type instanceof ArrayType)) return this.fail(`illegal initializer for ${typeName(type)}`, node);
    const { of } = type;
    const items = node.items.map((i) => this.assigned(i, of));
    return {
      node,
      type,
      run: (f) => {
        rt.tick(items.length >> 2);
        return new Arr(of, items.map((run) => run(f)));
      },
    };
  }

  // -------------------------------------------------------------- calls

  private readonly waits = new WeakMap<Expr, boolean>();

  /** Lambdas need to know their target first, and so does a call that takes one. */
  private mustWait(node: Expr): boolean {
    let known = this.waits.get(node);
    if (known === undefined) {
      if (node.type === "Lambda" || node.type === "MethodRef") known = true;
      else if (node.type === "Call") known = node.args.some((a) => this.mustWait(a)) && (!node.object || this.classNamed(node.object) !== null);
      else if (node.type === "New") known = node.of.args?.length === 0 && node.args.some((a) => this.mustWait(a));
      else known = node.type === "Conditional" && (this.mustWait(node.then) || this.mustWait(node.otherwise));
      this.waits.set(node, known);
    }
    return known;
  }

  private argument = (node: Expr): Argument => ({ node, value: this.mustWait(node) ? null : this.expression(node, null) });

  /** The class of a waiting call, to choose between methods. */
  private roughType(node: Expr): Type {
    if (node.type === "New") return erased(readType({ ...node.of, args: null }, this.names));
    if (node.type !== "Call") return UNKNOWN;
    const owner = this.classNamed(node.object) ?? this.cls;
    const found = this.methodsNamed(owner, node.name).find((m) => m.params.length === node.args.length);
    return found && isReference(found.returns) ? erased(found.returns) : UNKNOWN;
  }

  private methodsNamed(info: ClassInfo, name: string): MethodInfo[] {
    for (let c: ClassInfo | null = info; c; c = c.outer) {
      const found = this.findMethods(c, name);
      if (found.length) return found;
    }
    return [];
  }

  /** Whether an argument could be passed. Waiting ones are only looked at from the outside. */
  private accepts({ node, value }: Argument, to: Type, phase: Phase): boolean {
    if (value?.results) return value.results.values.every((v) => this.accepts({ node: v.node, value: v }, to, phase));
    if (value) return converts(value.type, to, phase);
    if (node.type === "Conditional") return this.accepts({ node: node.then, value: null }, to, phase) && this.accepts({ node: node.otherwise, value: null }, to, phase);
    if (to instanceof InferVar || to instanceof TypeVar) return true;
    if (!(to instanceof ClassType)) return false;
    if (node.type !== "Lambda" && node.type !== "MethodRef") return this.roughType(node) === UNKNOWN || isSubtype(this.roughType(node), erased(to));
    const fn = functionType(to);
    if (!fn) return false;
    if (node.type === "Lambda") {
      if (node.params.length !== fn.params.length) return false;
      if (node.body.type === "Block") return (fn.returns === VOID) === !this.returnsValue(node.body);
      return fn.returns !== VOID || ["Call", "New", "Assign", "Update"].includes(node.body.type);
    }
    return this.referenceFits(node, fn.params.length);
  }

  private returnsValue(node: unknown): boolean {
    if (Array.isArray(node)) return node.some((n) => this.returnsValue(n));
    if (typeof node !== "object" || node === null) return false;
    const { type, value } = node as { type?: string; value?: unknown };
    if (type === "Return") return value !== null;
    if (type === "Throw") return true;
    if (type === "Lambda" || type === "ClassNode" || !type) return Array.isArray((node as { catches?: unknown }).catches) || "body" in node ? this.returnsValue(Object.values(node)) : false;
    return Object.values(node).some((n) => typeof n === "object" && this.returnsValue(n));
  }

  private referenceFits(node: Of<"MethodRef">, count: number): boolean {
    if (node.name === "new") return true;
    const info = this.referenceClass(node);
    if (!info) return true;
    return this.findMethods(info, node.name).some((m) => (m.varargs ? count >= m.params.length - 1 : m.params.length === (m.isStatic ? count : count - 1)));
  }

  /** The class in `Person::getName`, or null for an object such as `list::add`. */
  private referenceClass(node: Of<"MethodRef">): ClassInfo | null {
    if (node.of) {
      const type = upperOf(readType({ ...node.of }, this.names));
      return type instanceof ClassType && !node.of.dims ? type.info : null;
    }
    return this.classNamed(node.object);
  }

  private isApplicable(m: MethodInfo, args: Argument[], owner: Map<TypeVar, Type>, phase: Phase | "varargs"): boolean {
    const count = m.params.length;
    if (phase === "varargs" ? !m.varargs || args.length < count - 1 : args.length !== count) return false;
    return attempt(() => {
      const map = new Map<TypeVar, Type>([...owner, ...m.typeParams.map((p): [TypeVar, Type] => [p, new InferVar(p)])]);
      return args.every((a, i) => this.accepts(a, substitute(this.parameterAt(m, i, phase === "varargs"), map), phase === "strict" ? "strict" : "loose"));
    });
  }

  private parameterAt(m: MethodInfo, i: number, spreads: boolean): Type {
    if (!spreads || i < m.params.length - 1) return m.params[i];
    return (m.params.at(-1) as ArrayType).of;
  }

  private isMoreSpecific(a: MethodInfo, b: MethodInfo, args: Argument[], spreads: boolean): boolean {
    return args.every((arg, i) => {
      const [x, y] = [erased(this.parameterAt(a, i, spreads)), erased(this.parameterAt(b, i, spreads))];
      if (!arg.value) {
        const [f, g] = [this.parameterAt(a, i, spreads), this.parameterAt(b, i, spreads)].map((t) => (t instanceof ClassType ? functionType(t) : null));
        // Between two functions, the one with the primitive result wins.
        if (f && g && f.returns !== g.returns) return !isReference(f.returns) || isReference(g.returns);
        return true;
      }
      return attempt(() => converts(x, y, "strict"));
    });
  }

  private choose(candidates: MethodInfo[], args: Argument[], owner: (m: MethodInfo) => Map<TypeVar, Type>, what: string, at: Located): { method: MethodInfo; spreads: boolean } {
    const usable = candidates.filter((m) => this.canUse(m));
    for (const phase of ["strict", "loose", "varargs"] as const) {
      const found = usable.filter((m) => this.isApplicable(m, args, owner(m), phase));
      if (!found.length) continue;
      const spreads = phase === "varargs";
      const best = found.filter((m) => found.every((o) => o === m || this.isMoreSpecific(m, o, args, spreads)));
      const [method] = best;
      if (!method || (best.length > 1 && best.every((m) => !m.isAbstract) && new Set(best.map((m) => signature(m))).size > 1))
        this.fail(`reference to ${found[0].name} is ambiguous`, at);
      return { method, spreads };
    }
    if (!usable.length) return this.fail(`${candidates[0].name}${what === "constructor" ? "" : "()"} has private access in ${candidates[0].owner.name}`, at);
    if (usable.length === 1 && !usable[0].varargs && usable[0].params.length === args.length) return { method: usable[0], spreads: false };
    const given = args.map((a) => (a.value ? typeName(settle(a.value.type)) : "a function")).join(", ") || "no arguments";
    const [only] = usable;
    if (args.some((a) => a.value?.type === VOID)) this.fail("'void' type not allowed here", at);
    if (usable.length === 1)
      this.fail(`${what} ${only.name} cannot be applied to given types: it needs ${only.params.map(typeName).join(", ") || "no arguments"}, but found ${given}`, at);
    return this.fail(`no suitable ${what} found for ${only.name}(${args.length ? given : ""})`, at);
  }

  /** Works out the types of a call and how its arguments are passed. */
  private apply(
    method: MethodInfo,
    spreads: boolean,
    args: Argument[],
    owner: Map<TypeVar, Type>,
    returns: Type,
    target: Type | null,
    at: Located,
    own: TypeVar[] = method.typeParams,
  ): { args: Run[]; type: Type } {
    const { rt } = this;
    const vars = own.map((p) => new InferVar(p));
    const given = at === this.explicit?.node ? this.explicit.types : [];
    if (given.length === vars.length) given.forEach((t, i) => (vars[i].value = t));
    const map = new Map<TypeVar, Type>([...owner, ...own.map((p, i): [TypeVar, Type] => [p, vars[i]])]);
    for (const v of vars) if (v.of.bounds.length) v.bound = substitute(v.of.bounds[0], map);
    const wanted = args.map((_, i) => substitute(this.parameterAt(method, i, spreads), map));
    const result = substitute(returns, map);
    const runs: Run[] = [];
    args.forEach((a, i) => {
      if (a.value) runs[i] = this.convert(a.value, writable(wanted[i]), true);
    });
    const hasWaiting = args.some((a) => !a.value);
    if (hasWaiting && target && isReference(target) && isReference(result) && vars.some((v) => v.isOpen))
      if (attempt(() => isSubtype(result, target))) isSubtype(result, target);
    // Functions whose parameters are known go first, because they can settle the others.
    const waiting = args.flatMap((a, i) => (a.value ? [] : [i]));
    const isReady = (i: number) => {
      const fn = wanted[i] instanceof ClassType ? functionType(wanted[i]) : null;
      return !fn || fn.params.every((p) => !(p instanceof InferVar) || !p.isOpen);
    };
    while (waiting.length) {
      const next = waiting.findIndex(isReady);
      const [i] = waiting.splice(Math.max(0, next), 1);
      const v = this.expression(args[i].node, writable(wanted[i]));
      runs[i] = this.convert(v, writable(wanted[i]), true);
    }
    // `M extends Map<K, V>` tells what the arguments of a `TreeMap::new` are.
    for (const v of vars) if (v.bound) for (const t of [...v.equal, ...v.lower]) if (mentionsOpen(t)) isSubtype(t, v.bound);
    for (const v of vars) {
      if (v.isOpen || !v.of.bounds.length) continue;
      const type = resolve(v);
      for (const b of v.of.bounds)
        if (!attempt(() => isSubtype(type, substitute(b, map)))) {
          const bound = typeName(substitute(b, map));
          this.fail(`incompatible types: ${typeName(type)} does not fit ${v.of.name} extends ${bound} in ${method.name}`, at);
        }
    }
    if (!spreads) return { args: runs, type: result };
    const fixed = method.params.length - 1;
    const rest = runs.slice(fixed);
    const of = settle(preview(substitute(this.parameterAt(method, fixed, true), map)) === UNKNOWN ? objectType() : preview(substitute(this.parameterAt(method, fixed, true), map)));
    return {
      args: [
        ...runs.slice(0, fixed),
        (f) => {
          rt.tick(rest.length >> 2);
          return new Arr(of, rest.map((r) => r(f)));
        },
      ],
      type: result,
    };
  }

  /** The type arguments that a call names itself, as in `List.<String>of()`. */
  private explicit: { node: Expr; types: Type[] } | null = null;

  private call(node: Of<"Call">, target: Type | null): Typed {
    const { name, object: on, given } = node;
    if (given && this.explicit?.node !== node) {
      const { explicit } = this;
      this.explicit = { node, types: given.map((g) => readType(g, this.names)) };
      const v = this.call(node, target);
      this.explicit = explicit;
      return v;
    }
    if (!on) return this.ownCall(node, target);
    if (on.type === "Super") {
      const parent = on.of ? this.findClass(on.of) : (this.cls.parent?.info ?? core.Object);
      if (!parent) return this.unknown("class", on.of, on);
      if (on.of && !this.cls.interfaces.some((i) => i.info === parent)) this.fail(`not an enclosing class: ${on.of}`, on);
      const base = asSuper(this.cls.type, parent)!;
      return this.callOn(node, this.selfOf(this.cls, on, null), base, target, true);
    }
    const info = this.classNamed(on);
    if (info) {
      const candidates = this.findMethods(info, name);
      if (!candidates.length) {
        if (on.type === "Name" && info.library) this.unknown("method", name, node, info);
        return this.unknown("method", name, node, info);
      }
      const args = node.args.map(this.argument);
      const { method, spreads } = this.choose(candidates, args, () => new Map(), "method", node);
      if (!method.isStatic) this.fail(`non-static method ${name}() cannot be referenced from a static context`, node);
      return this.staticCall(node, method, spreads, args, target);
    }
    const object = this.value(on);
    const type = upperOf(object.type);
    if (type instanceof Prim) return this.fail(type === VOID ? "void cannot be dereferenced" : `${typeName(type)} cannot be dereferenced`, node);
    if (type instanceof ArrayType) {
      const { rt } = this;
      if (name === "clone" && !node.args.length) {
        const get = this.notNull(object, 'Cannot invoke "Object.clone()"', node);
        return {
          node,
          type,
          run: (f) => {
            const { of, items } = get(f) as Arr;
            rt.tick(items.length >> 2);
            return new Arr(of, [...items]);
          },
        };
      }
      if (name === "length") this.fail("cannot find symbol: method length() (an array has the field length, without parentheses)", node);
      return this.callOn(node, object, objectType(), target, false);
    }
    return this.callOn(node, object, type as ClassType, target, false);
  }

  private ownCall(node: Of<"Call">, target: Type | null): Typed {
    const { name } = node;
    for (let c: ClassInfo | null = this.cls; c; c = c.outer) {
      const candidates = this.findMethods(c, name);
      if (!candidates.length) continue;
      const args = node.args.map(this.argument);
      const owner = (m: MethodInfo) => argumentsOf(asSuper(c!.type, m.owner)!);
      const { method, spreads } = this.choose(candidates, args, owner, "method", node);
      if (method.isStatic) return this.staticCall(node, method, spreads, args, target);
      return this.finishCall(node, this.selfOf(c, node, `method ${name}()`), c.type, method, spreads, args, target, false);
    }
    return this.unknown("method", name, node);
  }

  private staticCall(node: Of<"Call">, method: MethodInfo, spreads: boolean, args: Argument[], target: Type | null): Typed {
    const { rt } = this;
    const { args: runs, type } = this.apply(method, spreads, args, new Map(), method.returns, target, node);
    for (const t of method.throws) this.throws(t, node);
    const text = this.calleeText(node);
    const source = `${machineName(method.owner.type)}.${signature(method)}`;
    if (method.owner.library) {
      const native = rt.libraryStatic(method);
      return {
        node,
        type,
        source,
        isCall: true,
        run: (f) => {
          const values = runs.map((r) => r(f));
          return rt.callNative(native, method, null, values, node, text);
        },
      };
    }
    return {
      node,
      type,
      source,
      isCall: true,
      run: (f) => {
        const values = runs.map((r) => r(f));
        if (method.owner.start) rt.start(method.owner);
        rt.position = node;
        return rt.invoke(method, null, values);
      },
    };
  }

  private calleeText(node: Of<"Call">): string {
    const { rt } = this;
    return node.object ? `${rt.text(node.object)}.${node.name}` : node.name;
  }

  private callOn(node: Of<"Call">, object: Typed, type: ClassType, target: Type | null, isSuper: boolean): Typed {
    const { name } = node;
    let candidates = this.findMethods(type.info, name);
    // A type parameter with several bounds has the methods of all of them.
    if (!candidates.length && object.type instanceof TypeVar)
      for (const b of object.type.bounds) {
        const upper = upperOf(b);
        if (upper instanceof ClassType && !candidates.length) candidates = this.findMethods((type = upper).info, name);
      }
    if (!candidates.length) {
      if (this.findField(type.info, name)) this.fail(`cannot find symbol: method ${name}() in ${type.info.name} (${name} is a field, without parentheses)`, node);
      return this.unknown("method", name, node, type.info);
    }
    const args = node.args.map(this.argument);
    const owner = (m: MethodInfo) => argumentsOf(asSuper(type, m.owner) ?? m.owner.type);
    const { method, spreads } = this.choose(candidates, args, owner, "method", node);
    if (isSuper && method.isAbstract) this.fail(`abstract method ${name}() in ${method.owner.name} cannot be accessed directly`, node);
    if (method.isStatic) return this.staticCall(node, method, spreads, args, target);
    return this.finishCall(node, object, type, method, spreads, args, target, isSuper);
  }

  private finishCall(
    node: Of<"Call">,
    object: Typed,
    type: ClassType,
    method: MethodInfo,
    spreads: boolean,
    args: Argument[],
    target: Type | null,
    isSuper: boolean,
  ): Typed {
    const { rt } = this;
    const base = asSuper(type, method.owner) ?? method.owner.type;
    const isRaw = base.info.params.length > 0 && !base.args.length;
    const owner = argumentsOf(base);
    let returns = method.returns;
    if (method.owner === core.Object && method.name === "getClass") returns = new ClassType((returns as ClassType).info, [new Wildcard("any", null)]);
    const { args: runs, type: result } = this.apply(method, spreads, args, owner, returns, target, node);
    for (const t of method.throws) this.throws(t instanceof TypeVar ? settle(this.thrownBy(t, args)) : t, node);
    const text = this.calleeText(node);
    const known = method.owner === core.Object && !overridesObject(type.info, method.name) ? "Object" : machineName(type);
    const source = `${known}.${signature(method)}`;
    const get = this.notNull(object, `Cannot invoke "${source}"`, node);
    const count = runs.length;
    const [first, second] = runs;
    return {
      node,
      type: isRaw ? erased(result) : readable(result),
      source,
      isCall: true,
      run: (f) => {
        const self = count && object.source !== "this" ? object.run(f) : get(f);
        const values = count === 0 ? [] : count === 1 ? [first(f)] : count === 2 ? [first(f), second(f)] : runs.map((r) => r(f));
        if (self === null) {
          rt.position = node;
          rt.fail("NullPointerException", `Cannot invoke "${source}"${this.nullReason(object)}`);
        }
        rt.position = node;
        return rt.callMethod(method, self, values, node, text, isSuper);
      },
    };
  }

  /** `orElseThrow(IllegalStateException::new)` throws what its supplier makes. */
  private thrownBy(_: TypeVar, args: Argument[]): Type {
    const [{ node }] = args;
    const made = node.type === "Lambda" && node.body.type === "New" ? node.body.of : node.type === "MethodRef" && node.object?.type === "Name" ? node.object : null;
    const info = made && this.findClass(made.name);
    return new ClassType(info ?? core.RuntimeException);
  }

  // ---------------------------------------------------------------- new

  private new(node: Of<"New">, target: Type | null): Typed {
    let outer: Typed | null = null;
    let type: Type;
    if (node.outer) {
      outer = this.value(node.outer);
      const around = upperOf(outer.type);
      const info = around instanceof ClassType ? around.info.nested.get(node.of.name) : undefined;
      type = new ClassType(info ?? this.unknown("class", node.of.name, node));
    } else type = readType(node.of, this.names);
    if (!(type instanceof ClassType)) return this.fail(`unexpected type: a class is required here, but ${typeName(type)} was found`, node);
    let { info } = type;
    const isDiamond = node.of.args?.length === 0;
    if (info.kind === "enum") this.fail("enum classes must not be instantiated", node);
    if (isDiamond && !info.params.length) this.fail(`cannot infer type arguments for ${info.name}: it is not generic`, node);
    if (node.body) {
      if (isDiamond) type = target && target instanceof ClassType && isSubtype(erased(type), erased(target)) ? new ClassType(info, asSuper(settle(target), info)?.args ?? []) : erased(type);
      const base = type as ClassType;
      info = this.anonymousClass(node.body, base, node);
      return this.create(node, info, base, node.args, outer, null, base.info.kind === "interface" ? null : base);
    }
    if (info.isAbstract) this.fail(`${info.name} is abstract; cannot be instantiated`, node);
    if (info.library && !info.constructors.length) unsupported(`new ${info.name}()`, node);
    return this.create(node, info, type, node.args, outer, isDiamond ? target : null, null);
  }

  /** Makes an object. An anonymous class passes its arguments on to the constructor of `parent`. */
  create(node: Expr, info: ClassInfo, type: ClassType, nodes: Expr[], outer: Typed | null, target: Type | null, parent: ClassType | null): Typed {
    const { rt } = this;
    const made = parent ? parent.info : info;
    const args = nodes.map(this.argument);
    const isDiamond = node.type === "New" && node.of.args?.length === 0 && !parent;
    const own = isDiamond ? info.params : [];
    const base = parent ?? type;
    const { constructors } = made;
    let runs: Run[] = [];
    let constructor: MethodInfo | null = null;
    let result: Type = type;
    if (constructors.length) {
      const map = new Map(isDiamond ? [] : argumentsOf(base));
      const trial = new Map<TypeVar, Type>([...map, ...own.map((p): [TypeVar, Type] => [p, UNKNOWN])]);
      const { method, spreads } = this.choose(constructors, args, () => trial, "constructor", node);
      const applied = this.apply(method, spreads, args, map, isDiamond ? new ClassType(info, own) : base, target, node, [...own, ...method.typeParams]);
      runs = applied.args;
      if (isDiamond) result = applied.type;
      constructor = method;
      for (const t of method.throws) this.throws(t, node);
    } else {
      if (args.length) this.fail(`constructor ${made.name || "of an interface"} cannot be applied to given types: it needs no arguments, but found ${args.length}`, node);
      if (isDiamond) result = new ClassType(info, own.map((p) => new InferVar(p)));
    }
    if (info.library) {
      const native = rt.libraryConstructor(info);
      return {
        node,
        type: result,
        run: (f) => {
          const values = runs.map((r) => r(f));
          rt.position = node;
          return rt.createNative(native, constructor!, values);
        },
      };
    }
    const around = this.surroundings(info, node, outer);
    const isDirect = !parent;
    return {
      node,
      type: result,
      run: (f) => {
        const surroundings = around?.(f) ?? null;
        const values = runs.map((r) => r(f));
        if (info.start) rt.start(info);
        rt.position = node;
        return rt.create(info, isDirect ? constructor : null, values, surroundings, isDirect ? null : constructor);
      },
    };
  }

  /** A constructor that another constructor calls. */
  constructorCall(info: ClassInfo, type: ClassType, nodes: Expr[], at: Expr): { method: MethodInfo | null; args: Run[] } {
    const args = nodes.map(this.argument);
    const { constructors } = info;
    if (!constructors.length) {
      if (args.length) this.fail(`constructor ${info.name} cannot be applied to given types: it needs no arguments, but found ${args.length}`, at);
      return { method: null, args: [] };
    }
    const map = argumentsOf(type);
    const { method, spreads } = this.choose(constructors, args, () => map, "constructor", at);
    for (const t of method.throws) this.throws(t, at);
    return { method, args: this.apply(method, spreads, args, map, type, null, at).args };
  }

  /** Collects what the code of a class needs from around it, for it and its parents. */
  surroundings(info: ClassInfo, at: Expr, outer: Typed | null): ((f: Frame) => Inst["around"]) | null {
    const parts: ((f: Frame, to: NonNullable<Inst["around"]>) => void)[] = [];
    for (let c: ClassInfo | null = info; c && !c.library; c = c.parent?.info ?? null) {
      const cls = c;
      const local = this.classCode.get(cls);
      const isMember = !local && !cls.isStatic && cls.outer && !cls.outer.isImplicit;
      if (!cls.isStatic && cls.outer?.isImplicit && !local && this.isStaticHere()) this.fail(`non-static class ${cls.name} cannot be created from a static method`, at);
      if (!local && !isMember) continue;
      if (this.isInside(this.cls, cls) && this.cls !== cls.outer) {
        // Inside the class itself, the new object sees what this one sees.
        const self = this.selfRun(cls, at, null);
        parts.push((f, to) => {
          const known = (self(f) as Inst).around?.get(cls);
          if (known) to.set(cls, known);
        });
        continue;
      }
      let getOuter: Run = () => null;
      if (isMember) getOuter = outer && cls === info ? this.notNull(outer, "Cannot create an inner object", at) : this.selfRun(cls.outer!, at, null);
      else if (local && !local.code.isStatic) getOuter = this.selfRun(local.code.cls, at, null);
      const gets = local ? this.translate(cls, local.code, at) : [];
      parts.push((f, to) => void to.set(cls, { values: gets.map((g) => g(f)), outer: getOuter(f) }));
    }
    if (!parts.length) return null;
    return (f) => {
      const to: NonNullable<Inst["around"]> = new Map();
      for (const p of parts) p(f, to);
      return to;
    };
  }

  private isStaticHere(): boolean {
    for (let code: Code | null = this.code; code; code = this.classCode.get(code.cls)?.code ?? null) {
      if (code.isStatic) return true;
      for (let c: ClassInfo | null = code.cls; c && !c.isImplicit; c = c.outer) if (c.isStatic) return true;
    }
    return false;
  }

  /** The variables a local class uses, read from the code that creates an object of it. */
  private translate(cls: ClassInfo, declared: Code, at: Located): Run[] {
    if (declared === this.code) return cls.around;
    return this.aroundVariables(cls).map((v) => this.access(v, at));
  }

  // ---------------------------------------------------------- functions

  private functionTarget(node: Expr, target: Type | null, what: string): { type: ClassType; fn: NonNullable<ReturnType<typeof functionType>> } {
    const type = target instanceof InferVar ? preview(target) : target;
    if (!type || type === UNKNOWN) return this.fail(`${what} not expected here: its type is not known`, node);
    const fn = type instanceof ClassType ? functionType(type) : null;
    if (!fn) return this.fail(`incompatible types: ${typeName(settle(type))} is not a functional interface`, node);
    return { type: type as ClassType, fn };
  }

  private lambda(node: Of<"Lambda">, target: Type | null): Typed {
    const { rt } = this;
    const { type, fn } = this.functionTarget(node, target, "lambda expression");
    if (fn.params.length !== node.params.length) this.fail("incompatible types: incompatible parameter types in lambda expression", node);
    const code: Code = {
      kind: "lambda",
      parent: this.code,
      cls: this.cls,
      isStatic: this.code.isStatic,
      slots: { size: 0 },
      captures: [],
      returns: null,
      found: [],
      loops: 0,
    };
    const params = node.params.map((p, i) => {
      if (!p.of) return settle(fn.params[i]);
      const given = readType(p.of, this.names);
      if (!converts(given, fn.params[i], "strict") || !converts(settle(fn.params[i]), given, "strict")) this.fail("incompatible types: incompatible parameter types in lambda expression", p);
      return given;
    });
    const isOpen = fn.returns instanceof InferVar || this.isOpenType(fn.returns);
    code.returns = isOpen ? null : fn.returns;
    const outer = { code: this.code, flow: this.flow, isAlive: this.isAlive, thrown: this.thrown };
    this.code = code;
    this.flow = this.copyFlow(this.flow);
    this.isAlive = true;
    this.thrown = [];
    let expression: Run | null = null;
    let block: Run | null = null;
    this.inside(() => {
      node.params.forEach((p, i) => this.declareVariable(p.name, params[i], p));
      if (node.body.type === "Block") {
        code.found = [];
        const wanted = isOpen ? fn.returns : null;
        this.openReturn = wanted;
        block = this.lambdaBody(node.body, code);
      } else if (fn.returns === VOID) {
        const v = this.expression(node.body, null);
        if (!["Call", "New", "Assign", "Update"].includes(node.body.type)) this.fail("incompatible types: bad return type in lambda expression: a statement is needed here", node.body);
        expression = v.run;
      } else {
        const v = this.expression(node.body, fn.returns);
        if (v.type === VOID) this.fail("incompatible types: bad return type in lambda expression: void cannot be used as a value", node.body);
        if (!this.fits(v, fn.returns) && !converts(v.type, fn.returns))
          this.fail(`incompatible types: bad return type in lambda expression: ${typeName(settle(v.type))} cannot be converted to ${typeName(settle(fn.returns))}`, node.body);
        expression = this.convert(v, fn.returns);
      }
    });
    const unreported = this.thrown.find((t) => !fn.method.throws.some((d) => isSubtype(t.type, d)));
    if (unreported) this.fail(`unreported exception ${typeName(unreported.type)}; must be caught or declared to be thrown`, unreported.at);
    Object.assign(this, outer);

    const { captures, slots } = code;
    const names = node.params.map((p) => p.name);
    const { method } = fn;
    const { info } = type;
    const isValue = fn.returns !== VOID;
    const run = expression as Run | null;
    const body = block as Run | null;
    return {
      node,
      type,
      run: (f) => {
        const kept = captures.map((c) => c.get(f));
        const { self } = f;
        const scope = rt.capture();
        return new Fn(
          info,
          method,
          (args) =>
            rt.runLambda(scope, (own) => {
              const inner = new Frame(slots.size, self);
              captures.forEach((c, i) => (inner.locals[c.slot] = kept[i]));
              args.forEach((a, i) => {
                inner.locals[i] = a;
                rt.declareLocal(inner, i, names[i], shown(params[i], a), "param");
              });
              rt.step("call", own, undefined, "lambda");
              if (!run) {
                body!(inner);
                return inner.result;
              }
              const v = run(inner);
              if (isValue) rt.step("return", node.body, isReference(fn.returns) ? v : shown(fn.returns, v));
              return v;
            }),
          "lambda",
          scope,
        );
      },
    };
  }

  /** What the results of a lambda block teach the call around it. */
  protected openReturn: Type | null = null;

  private isOpenType = (t: Type): boolean =>
    t instanceof InferVar ? !t.value : t instanceof ClassType ? t.args.some(this.isOpenType) : t instanceof ArrayType ? this.isOpenType(t.of) : t instanceof Wildcard && Boolean(t.bound && this.isOpenType(t.bound));

  private methodRef(node: Of<"MethodRef">, target: Type | null): Typed {
    const { rt } = this;
    const { type, fn } = this.functionTarget(node, target, "method reference");
    this.learnFromReference(node, fn.params);
    const params = fn.params.map(settle);
    // The arguments of the function arrive in the first slots of a frame of their own.
    const read = (i: number): Expr => ({ ...node, type: "Held", code: { node, type: params[i], run: (f: Frame) => f.locals[i] } satisfies Typed });
    const all = params.map((_, i) => read(i));
    let inner: Typed;
    let bound: Run | null = null;
    const saved = { code: this.code, thrown: this.thrown };
    if (node.name === "new") {
      const of = node.of ?? this.typeOfName(node.object!);
      const made = readType(of, this.names);
      if (made instanceof ArrayType) inner = this.value({ ...node, type: "NewArray", of: { ...of, dims: of.dims }, sizes: all, init: null });
      else {
        const { info } = made as ClassType;
        const args = info.params.length && !of.args ? [] : of.args;
        const wanted = fn.returns instanceof InferVar ? null : fn.returns;
        inner = this.expression({ ...node, type: "New", of: { ...of, args }, args: all, body: null, outer: null }, wanted === VOID ? null : wanted);
      }
    } else {
      const cls = this.referenceClass(node);
      const callee = (object: Expr | null, args: Expr[]): Of<"Call"> => ({ ...node, type: "Call", object, name: node.name, args });
      if (cls) {
        const methods = this.findMethods(cls, node.name);
        if (!methods.length) this.unknown("method", node.name, node, cls);
        const name = node.object ?? ({ ...node, type: "Name", name: node.of!.name } as Expr);
        const statics = methods.some((m) => m.isStatic && (m.varargs || m.params.length === params.length));
        const first = params.length > 0 && isReference(params[0]) && isSubtype(erased(params[0]), erased(cls.type));
        const onFirst = first && methods.some((m) => !m.isStatic && m.params.length === params.length - 1);
        if (!statics && !onFirst) this.fail(`incompatible types: invalid method reference ${rt.text(node)}`, node);
        if (onFirst && statics && !this.staticFits(methods, params)) inner = this.call(callee(all[0], all.slice(1)), null);
        else if (statics) inner = this.call(callee(name, all), null);
        else inner = this.call(callee(all[0], all.slice(1)), null);
      } else if (node.object?.type === "Super" || node.object?.type === "This") inner = this.call(callee(node.object, all), null);
      else {
        // `list::add` evaluates the list once, when the reference is made.
        const object = this.value(node.object ?? this.fail("illegal start of expression", node));
        bound = this.notNull(object, `Cannot invoke "Object.getClass()"`, node);
        const slot = params.length;
        inner = this.call(callee({ ...node, type: "Held", code: { node, type: object.type, run: (f: Frame) => f.locals[slot], source: object.source } satisfies Typed }, all), null);
      }
    }
    const { thrown } = this;
    Object.assign(this, saved);
    const unreported = thrown.slice(saved.thrown.length).find((t) => !fn.method.throws.some((d) => isSubtype(t.type, d)));
    if (unreported) this.fail(`incompatible thrown types ${typeName(unreported.type)} in functional expression`, node);
    let run = inner.run;
    if (fn.returns !== VOID) {
      if (inner.type === VOID || !converts(inner.type, fn.returns))
        this.fail(`incompatible types: bad return type in method reference: ${typeName(settle(inner.type))} cannot be converted to ${typeName(settle(fn.returns))}`, node);
      run = this.convert(inner, fn.returns);
    }
    const { slots } = this.code;
    const { info } = type;
    const { method } = fn;
    const name = rt.text(node);
    return {
      node,
      type,
      run: (f) => {
        const object = bound?.(f) ?? null;
        const { self } = f;
        // Outer variables that a constructor needs are read from the frame around.
        const around = f.locals;
        return new Fn(
          info,
          method,
          (args) => {
            const own = new Frame(Math.max(slots.size, around.length, params.length + 1), self);
            for (let i = 0; i < around.length; i++) own.locals[i] = around[i];
            args.forEach((a, i) => (own.locals[i] = a));
            if (bound) own.locals[params.length] = object;
            return run(own);
          },
          name,
        );
      },
    };
  }

  /** `comparing(Person::age)` tells that the function takes a Person, when nothing else does. */
  private learnFromReference(node: Of<"MethodRef">, params: Type[]): void {
    const info = this.referenceClass(node);
    if (!info || node.name === "new" || !params.some((p) => p instanceof InferVar && p.isOpen)) return;
    const methods = this.findMethods(info, node.name);
    if (methods.length !== 1) return;
    const [m] = methods;
    const given = m.isStatic ? m.params : [info.params.length ? erased(info.type) : info.type, ...m.params];
    if (given.length === params.length) params.forEach((p, i) => p instanceof InferVar && p.isOpen && isSubtype(p, boxed(given[i])));
  }

  private staticFits(methods: MethodInfo[], params: Type[]): boolean {
    return methods.some((m) => m.isStatic && m.params.length === params.length && m.params.every((p, i) => attempt(() => converts(params[i], erased(p)))));
  }

  private typeOfName(node: Expr): Extract<Expr, { type: "New" }>["of"] {
    const parts: string[] = [];
    let e = node;
    while (e.type === "Field") {
      parts.unshift(e.name);
      e = e.object;
    }
    if (e.type !== "Name") return this.fail("illegal start of type", node);
    return { start: node.start, end: node.end, loc: node.loc, name: [e.name, ...parts].join("."), args: null, dims: 0 };
  }

  /** What a for-each loop over a value gives, or null when it cannot be walked. */
  protected elementOf(t: Type): Type | null {
    const upper = upperOf(t);
    if (upper instanceof ArrayType) return upper.of;
    const found = asSuper(t, core.Iterable);
    return found && (found.args.length ? readable(found.args[0]) : objectType());
  }
}
