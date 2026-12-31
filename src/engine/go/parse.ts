import { EngineError, isHostOverflow, limit, unsupported } from "../errors";
import type { Constant } from "./numbers";
import { type Position, refuse, type Token, tokenize } from "./tokens";
import type { Conversion, Func, Selection, Type, Var } from "./types";
import type { Value } from "./values";

/** The part after `of` is filled in by the checker, for the interpreter. */
interface Checked {
  of?: Type;
  /** The value, when it is known before the program runs. */
  constant?: Constant;
  /** The type an interface gets to know when the value is stored in one. */
  box?: Type;
  /** Runs a function, so it can change what the expressions next to it read. */
  calls?: boolean;
  /** The variable or function it names. */
  refers?: Var | Func;
  /** The constant as the running program sees it. */
  ready?: Value;
}

type Node<T> = Position & T;

export type Name = Node<{ type: "Name"; name: string } & Checked>;

export interface Item {
  key?: Expr;
  value: Expr;
  /** The field or index it fills. */
  index?: number;
}

export type Expr =
  | Name
  | Node<
      Checked &
        (
          | { type: "Literal"; kind: "int" | "float" | "rune" | "string"; text: string }
          | { type: "Composite"; of?: Type; typ: Expr | null; items: Item[]; close: Position; length?: number; pointer?: boolean }
          | { type: "Function"; fn: FunctionNode }
          | { type: "Paren"; value: Expr }
          | { type: "Selector"; object: Expr; name: string; at: Position; selection?: Selection }
          | { type: "Index"; object: Expr; indexes: Expr[]; pair?: boolean }
          | { type: "Slice"; object: Expr; parts: (Expr | undefined)[] }
          | { type: "Assert"; object: Expr; to: Expr | null; target?: Type; pair?: boolean }
          | CallShape
          | { type: "Unary"; operator: string; value: Expr }
          | { type: "Star"; value: Expr }
          | { type: "Binary"; operator: string; left: Expr; right: Expr }
          | { type: "ArrayType"; length: Expr | "..." | null; element: Expr }
          | { type: "MapType"; key: Expr; value: Expr }
          | { type: "FuncType"; signature: SignatureNode }
          | { type: "StructType"; fields: FieldNode[] }
          | { type: "InterfaceType"; members: MemberNode[] }
          | { type: "Ellipsis"; element: Expr }
        )
    >;

interface CallShape {
  type: "Call";
  callee: Expr;
  args: Expr[];
  /** Ends with `...`. */
  spread: boolean;
  close: Position;
  action?: "convert" | "call" | "builtin";
  /** Where the arguments of a `...` parameter begin, and their type. */
  rest?: { from: number; type: Type };
  /** `f(g())`, where each result may need a conversion. */
  converts?: Conversion[];
}

export type Call = Extract<Expr, { type: "Call" }>;
export type Composite = Extract<Expr, { type: "Composite" }>;

export interface Param {
  name?: Name;
  typ: Expr;
}

export interface FieldNode {
  name: Name;
  typ: Expr;
  embedded: boolean;
}

export interface MemberNode {
  /** Without a name it is an embedded interface or a union of types. */
  name?: Name;
  signature?: SignatureNode;
  terms?: { tilde: boolean; typ: Expr }[];
}

export interface SignatureNode {
  params: Param[];
  results: Param[];
}

export type FunctionNode = Node<{
  name: string;
  signature: SignatureNode;
  body: Block | null;
  /** Filled in by the checker; a parameter without a name is null. */
  params?: (Var | null)[];
  results?: Var[];
  receiver?: Var | null;
  of?: Type;
  defers?: boolean;
}>;

export type Block = Node<{ type: "Block"; body: Stmt[]; close: Position; declares?: boolean }>;

export type Spec = Node<{
  names: Name[];
  typ?: Expr;
  values: Expr[];
  /** The position in its group, which is the value of iota. */
  iota: number;
  /** A constant that repeats the expression of an earlier line. */
  repeats?: boolean;
  vars?: Var[];
  converts?: Conversion[];
}>;

export type TypeSpec = Node<{ name: Name; params: TypeParamNode[]; alias: boolean; typ: Expr }>;

export interface TypeParamNode {
  name: Name;
  constraint: Expr;
}

export type Case = Node<{
  /** Null for `default`. */
  tests: Expr[] | null;
  body: Stmt[];
  declares?: boolean;
  /** The types of a type switch; null stands for nil. */
  types?: (Type | null)[];
  bound?: Var;
}>;

export type Stmt =
  | Block
  | Node<
      | { type: "Expression"; value: Expr }
      | { type: "Assign"; targets: Expr[]; operator: string; values: Expr[]; fresh?: (Var | null)[]; converts?: Conversion[] }
      | { type: "Var"; specs: Spec[] }
      | { type: "Const"; specs: Spec[] }
      | { type: "Type"; specs: TypeSpec[] }
      | { type: "If"; init?: Stmt; test: Expr; body: Block; otherwise?: Stmt; declares?: boolean }
      | { type: "For"; init?: Stmt; test?: Expr; post?: Stmt; body: Block; declares?: boolean }
      | {
          type: "Range";
          targets: Expr[];
          define: boolean;
          subject: Expr;
          body: Block;
          fresh?: (Var | null)[];
          converts?: Conversion[];
        }
      | { type: "Switch"; init?: Stmt; tag?: Expr; cases: Case[]; declares?: boolean }
      | { type: "TypeSwitch"; init?: Stmt; name?: Name; subject: Expr; cases: Case[]; declares?: boolean }
      | { type: "Return"; values: Expr[]; converts?: Conversion[] }
      | { type: "Break" | "Continue"; label?: Name }
      | { type: "Labeled"; label: Name; body: Stmt }
      | { type: "Defer"; call: Expr }
      | { type: "Fallthrough" }
      | { type: "Empty" }
    >;

export type Statement<T extends Stmt["type"]> = Extract<Stmt, { type: T }>;

export type FuncDecl = Node<{
  type: "Func";
  name: Name;
  receiver?: Param;
  params: TypeParamNode[];
  fn: FunctionNode;
}>;

export type Decl = Statement<"Var"> | Statement<"Const"> | Statement<"Type"> | FuncDecl;

export type Import = Node<{ path: string; name?: Name }>;

export interface File {
  /** False for a piece of a program, which may leave out `package`, imports and `main`. */
  whole: boolean;
  imports: Import[];
  decls: Decl[];
}

const levels: Record<string, number> = {};
for (const [i, group] of ["||", "&&", "== != < <= > >=", "+ - | ^", "* / % << >> & &^"].entries())
  for (const operator of group.split(" ")) levels[operator] = i + 1;

const assignments = new Set("= := += -= *= /= %= &= |= ^= <<= >>= &^=".split(" "));
const unary = new Set(["+", "-", "!", "^", "&", "~"]);
/** Operators that a statement can begin with. */
const starters = new Set(["+", "-", "!", "^", "&", "*", "(", "[", "<-"]);
const punctuation: Record<string, string> = { ",": "comma", ";": "semicolon or newline" };

/** Removes the parentheses around an expression. */
export function bare(e: Expr): Expr {
  while (e.type === "Paren") e = e.value;
  return e;
}

/** Writes an expression the way the Go compiler does in its messages. */
export function show(e: Expr): string {
  const list = (items: Expr[]) => items.map(show).join(", ");
  switch (e.type) {
    case "Name":
      return e.name;
    case "Literal":
      return e.text;
    case "Composite":
      return `${e.typ ? show(e.typ) : ""}{${e.items.length ? "…" : ""}}`;
    case "Function":
      return `func${signature(e.fn.signature)} {…}`;
    case "Paren":
      return `(${show(e.value)})`;
    case "Selector":
      return `${show(e.object)}.${e.name}`;
    case "Index":
      return `${show(e.object)}[${list(e.indexes)}]`;
    case "Slice":
      return `${show(e.object)}[${e.parts.map((p) => (p ? show(p) : "")).join(":")}]`;
    case "Assert":
      return `${show(e.object)}.(${e.to ? show(e.to) : "type"})`;
    case "Call":
      return `${show(e.callee)}(${list(e.args)}${e.spread ? "..." : ""})`;
    case "Unary":
      return e.operator + show(e.value);
    case "Star":
      return `*${show(e.value)}`;
    case "Binary":
      return `${show(e.left)} ${e.operator} ${show(e.right)}`;
    case "ArrayType":
      return `[${e.length === null ? "" : e.length === "..." ? "..." : show(e.length)}]${show(e.element)}`;
    case "MapType":
      return `map[${show(e.key)}]${show(e.value)}`;
    case "FuncType":
      return `func${signature(e.signature)}`;
    case "StructType":
      return `struct{${e.fields.map((f) => (f.embedded ? show(f.typ) : `${f.name.name} ${show(f.typ)}`)).join("; ")}}`;
    case "InterfaceType":
      return e.members.length ? "interface{…}" : "interface{}";
    case "Ellipsis":
      return `...${show(e.element)}`;
  }
}

function signature({ params, results }: SignatureNode): string {
  const list = (items: Param[]) => items.map((p) => (p.name ? `${p.name.name} ` : "") + show(p.typ)).join(", ");
  const out = results.length > 1 || results[0]?.name ? ` (${list(results)})` : results.length ? ` ${show(results[0].typ)}` : "";
  return `(${list(params)})${out}`;
}

class Parser {
  private at = 0;
  /** Below zero in the head of `if`, `for` and `switch`, where `T {` begins the body. */
  private nesting = 0;

  constructor(private readonly tokens: Token[]) {}

  // -------------------------------------------------------------- tokens

  private get token(): Token {
    return this.tokens[this.at];
  }

  private get ended(): boolean {
    return this.token.kind === "end";
  }

  private is(...texts: string[]): boolean {
    const { kind, text } = this.token;
    return (kind === "op" || kind === "keyword") && texts.includes(text);
  }

  private take(text: string): boolean {
    if (!this.is(text)) return false;
    this.at++;
    return true;
  }

  private next(): Token {
    return this.tokens[this.at++];
  }

  private want(text: string): Token {
    if (!this.is(text)) this.fail(`expected ${punctuation[text] ?? text}`);
    return this.next();
  }

  /** `expected x`, `in x`, `at x` and `after x` follow the name of the token that is in the way. */
  private fail(message: string, at: Position = this.token): never {
    if (!/^(expected|in|at|after) /.test(message)) return refuse(`syntax error: ${message}`, at);
    if (this.is("chan", "go", "select", "goto", "<-")) this.rejected();
    const { kind, text, value } = this.token;
    const found =
      kind === "name"
        ? `name ${text}`
        : kind === "keyword"
          ? `keyword ${text}`
          : kind === "op"
            ? text === ";"
              ? String(value)
              : (punctuation[text] ?? text)
            : kind === "end"
              ? text
              : `literal ${text}`;
    const comma = message.startsWith("expected") ? "," : "";
    return refuse(`syntax error: unexpected ${found}${comma} ${message}`, at);
  }

  private rejected(): never {
    const names: Record<string, string> = { go: "goroutines (go)", chan: "channels", "<-": "channels" };
    const { text } = this.token;
    return unsupported(names[text] ?? text, this.token);
  }

  private node<T>(from: Position, fields: T): Node<T> {
    const { end } = this.tokens[Math.max(0, this.at - 1)];
    return { start: from.start, end: Math.max(end, from.end), loc: from.loc, ...fields };
  }

  private name(): Name {
    if (this.token.kind !== "name") this.fail("expected name");
    const token = this.next();
    return this.node(token, { type: "Name", name: token.text });
  }

  /** Items up to a closing bracket, with a separator that may also follow the last one. */
  private list(context: string, separator: string, close: string, item: () => void): Token {
    while (this.token.kind !== "end" && !this.is(close)) {
      item();
      if (!this.take(separator) && !this.is(close))
        this.fail(`in ${context}; possibly missing ${punctuation[separator]} or ${close}`);
    }
    return this.want(close);
  }

  // -------------------------------------------------------- declarations

  file(): File {
    const whole = this.is("package");
    if (whole) {
      this.at++;
      const name = this.name();
      if (name.name !== "main") unsupported(`package ${name.name}`, name);
      this.want(";");
    }
    const imports: Import[] = [];
    const decls: Decl[] = [];
    while (!this.ended) {
      const { text } = this.token;
      if (this.is("import")) {
        if (decls.length) this.fail("imports must appear before other declarations");
        this.at++;
        this.group(() => imports.push(this.import()));
      } else if (this.is("func")) decls.push(this.funcDecl());
      else if (this.is("const", "var", "type")) decls.push(this.declaration());
      else if (text === "{" && decls.at(-1)?.type === "Func" && !(decls.at(-1) as FuncDecl).fn.body)
        this.fail("unexpected semicolon or newline before {");
      else this.fail("non-declaration statement outside function body");
      if (!this.ended && !this.take(";")) this.fail("after top level declaration");
    }
    return { whole, imports, decls };
  }

  /** One thing, or several between parentheses. */
  private group(item: (index: number) => void): void {
    if (!this.take("(")) return item(0);
    let index = 0;
    this.list("grouped declaration", ";", ")", () => item(index++));
  }

  private import(): Import {
    const start = this.token;
    if (this.is(".")) unsupported("import with a dot", start);
    const name = this.token.kind === "name" ? this.name() : undefined;
    if (this.token.kind !== "string") this.fail("missing import path; require quoted string");
    const path = String(this.next().value);
    return this.node(start, { path, name });
  }

  private declaration(): Exclude<Decl, FuncDecl> {
    const start = this.next();
    if (start.text === "type") {
      const specs: TypeSpec[] = [];
      this.group(() => specs.push(this.typeSpec()));
      return this.node(start, { type: "Type", specs });
    }
    const specs: Spec[] = [];
    const isConst = start.text === "const";
    let last: Spec | undefined;
    this.group((iota) => {
      const from = this.token;
      const names = [this.name()];
      while (this.take(",")) names.push(this.name());
      if (this.is(":=")) this.fail("expected =");
      const typ = this.is("=", ";", ")") || this.token.kind === "end" ? undefined : this.typeExpr();
      const values = this.take("=") ? this.expressions() : [];
      if (isConst && last && !typ && !values.length)
        return specs.push(this.node(from, { names, typ: last.typ, values: last.values, iota, repeats: true }));
      last = this.node(from, { names, typ, values, iota });
      specs.push(last);
    });
    return this.node(start, { type: isConst ? "Const" : "Var", specs });
  }

  private typeSpec(): TypeSpec {
    const start = this.token;
    const name = this.name();
    const params = this.is("[") && this.startsTypeParams() ? this.typeParams() : [];
    const alias = this.take("=");
    if (!this.startsType()) this.fail("in type declaration");
    if (alias && params.length) unsupported("generic type aliases", start);
    const typ = this.typeExpr();
    return this.node(start, { name, params, alias, typ });
  }

  /** Tells `type T[P any]` from `type T [n]int`. */
  private startsTypeParams(): boolean {
    const [, first, second] = this.tokens.slice(this.at, this.at + 3);
    return (
      first.kind === "name" &&
      (second.kind === "name" || (second.kind !== "end" && [",", "interface", "~", "[", "func", "map", "("].includes(second.text)))
    );
  }

  private typeParams(): TypeParamNode[] {
    this.want("[");
    if (this.is("]")) this.fail("empty type parameter list");
    const params: TypeParamNode[] = [];
    let open: Name[] = [];
    this.list("type parameter list", ",", "]", () => {
      if (this.token.kind !== "name") this.fail("expected ]");
      open.push(this.name());
      if (this.is(",")) return;
      if (this.is("]")) this.fail("missing type constraint");
      const start = this.token;
      const terms = this.union();
      const only = terms.length === 1 && !terms[0].tilde;
      const constraint: Expr = only ? terms[0].typ : this.node(start, { type: "InterfaceType", members: [{ terms }] });
      params.push(...open.map((name) => ({ name, constraint })));
      open = [];
    });
    if (open.length) this.fail("missing type constraint");
    return params;
  }

  private union(): { tilde: boolean; typ: Expr }[] {
    const terms: { tilde: boolean; typ: Expr }[] = [];
    do terms.push({ tilde: this.take("~"), typ: this.typeExpr() });
    while (this.take("|"));
    return terms;
  }

  private funcDecl(): FuncDecl {
    const start = this.want("func");
    let receiver: Param | undefined;
    if (this.is("(")) {
      const list = this.params();
      if (!list.length) refuse("method has no receiver", start);
      if (list.length > 1) refuse("method has multiple receivers", start);
      receiver = list[0];
    }
    if (this.token.kind !== "name") this.fail(receiver ? "expected name" : "expected name or (");
    const name = this.name();
    const params = this.is("[") ? this.typeParams() : [];
    const from = this.token;
    const signature = this.signature();
    const body = this.is("{") ? this.functionBody() : null;
    const fn: FunctionNode = this.node(from, { name: name.name, signature, body });
    return this.node(start, { type: "Func", name, receiver, params, fn });
  }

  private functionBody(): Block {
    const { nesting } = this;
    this.nesting = 0;
    const body = this.block();
    this.nesting = nesting;
    return body;
  }

  private signature(): SignatureNode {
    if (!this.is("(")) this.fail("expected (");
    const params = this.params();
    if (this.is("(")) return { params, results: this.params() };
    const typ = this.startsType() ? this.typeExpr() : null;
    return { params, results: typ ? [{ typ }] : [] };
  }

  private startsType(): boolean {
    return this.token.kind === "name" || this.is("*", "[", "func", "struct", "map", "interface", "(", "chan", "<-");
  }

  /** `(a, b int, c string)` or `(int, string)`: only the whole list tells which. */
  private params(): Param[] {
    this.want("(");
    const { nesting } = this;
    this.nesting = 0;
    const found: { name?: Name; typ?: Expr }[] = [];
    const close = this.list("parameter list", ",", ")", () => {
      if (!this.startsType() && !this.is("...")) this.fail("expected )");
      if (this.token.kind !== "name") return void found.push({ typ: this.paramType() });
      const name = this.name();
      if (this.is(".")) return void found.push({ typ: this.qualified(name) });
      if (this.is("[")) {
        // `a []int` and `T[int]` differ in what follows the bracket.
        const second = this.tokens[this.at + 1];
        const isArray = second.text === "]" || ((second.kind === "int" || second.text === "...") && this.tokens[this.at + 2].text === "]");
        if (!isArray) {
          const before = this.at;
          const typ = this.qualified(name);
          if (this.is(",", ")")) return void found.push({ typ });
          this.at = before;
        }
      }
      found.push(this.is(",", ")") ? { name } : { name, typ: this.paramType() });
    });
    this.nesting = nesting;
    if (!found.some((p) => p.name && p.typ)) return found.map(({ name, typ }) => ({ typ: typ ?? name! }));
    const out: Param[] = [];
    let typ: Expr | undefined;
    for (const p of found.toReversed()) {
      if (p.typ && !p.name) this.fail("missing parameter name", p.typ);
      typ = p.typ ?? typ;
      if (!typ) this.fail("missing parameter type", close);
      out.unshift({ name: p.name, typ: typ! });
    }
    return out;
  }

  private paramType(): Expr {
    const start = this.token;
    if (!this.take("...")) return this.typeExpr();
    return this.node(start, { type: "Ellipsis", element: this.typeExpr() });
  }

  // --------------------------------------------------------------- types

  typeExpr(): Expr {
    const start = this.token;
    if (start.kind === "name") return this.qualified(this.name());
    if (this.is("chan", "<-")) this.rejected();
    if (this.take("*")) return this.node(start, { type: "Star", value: this.typeExpr() });
    if (this.take("(")) {
      const value = this.typeExpr();
      this.want(")");
      return this.node(start, { type: "Paren", value });
    }
    if (this.is("[")) return this.arrayType();
    if (this.take("map")) {
      this.want("[");
      const key = this.typeExpr();
      this.want("]");
      return this.node(start, { type: "MapType", key, value: this.typeExpr() });
    }
    if (this.take("func")) return this.node(start, { type: "FuncType", signature: this.signature() });
    if (this.is("struct")) return this.structType();
    if (this.is("interface")) return this.interfaceType();
    return this.fail("expected type");
  }

  /** `pkg.Name` and type arguments after a name. */
  private qualified(name: Name): Expr {
    let typ: Expr = name;
    if (this.take(".")) {
      const member = this.name();
      typ = this.node(name, { type: "Selector", object: name, name: member.name, at: member });
    }
    if (!this.take("[")) return typ;
    const indexes: Expr[] = [];
    this.list("type argument list", ",", "]", () => indexes.push(this.typeExpr()));
    if (!indexes.length) this.fail("expected type argument list");
    return this.node(name, { type: "Index", object: typ, indexes });
  }

  private arrayType(): Expr {
    const start = this.want("[");
    if (this.take("]")) return this.node(start, { type: "ArrayType", length: null, element: this.typeExpr() });
    this.nesting++;
    const length = this.take("...") ? "..." : this.expression();
    if (this.is(",")) this.fail("unexpected comma; expected ]");
    this.nesting--;
    this.want("]");
    return this.node(start, { type: "ArrayType", length, element: this.typeExpr() });
  }

  private structType(): Expr {
    const start = this.next();
    this.want("{");
    const fields: FieldNode[] = [];
    this.list("struct type", ";", "}", () => {
      if (this.is("(")) this.fail("cannot parenthesize embedded type");
      const names: Name[] = [];
      const from = this.token;
      if (!this.is("*")) {
        if (from.kind !== "name") this.fail("expected field name or embedded type");
        names.push(this.name());
      }
      if (!names.length || this.is(".", ";", "}") || this.token.kind === "string") {
        const pointer = this.take("*");
        const base = this.qualified(names[0] ?? this.name());
        const plain = base.type === "Index" ? base.object : base;
        const name: Name = plain.type === "Selector" ? this.node(plain.at, { type: "Name", name: plain.name }) : (plain as Name);
        fields.push({ name, typ: pointer ? this.node(from, { type: "Star", value: base }) : base, embedded: true });
      } else {
        while (this.take(",")) names.push(this.name());
        const typ = this.typeExpr();
        fields.push(...names.map((name) => ({ name, typ, embedded: false })));
      }
      if (this.token.kind === "string") unsupported("struct tags", this.token);
    });
    return this.node(start, { type: "StructType", fields });
  }

  private interfaceType(): Expr {
    const start = this.next();
    this.want("{");
    const members: MemberNode[] = [];
    this.list("interface type", ";", "}", () => {
      if (this.token.kind === "name" && this.tokens[this.at + 1].text === "(") {
        const name = this.name();
        members.push({ name, signature: this.signature() });
      } else members.push({ terms: this.union() });
    });
    return this.node(start, { type: "InterfaceType", members });
  }

  // ---------------------------------------------------------- statements

  private block(context = ""): Block {
    const start = this.token;
    if (!this.is("{")) this.fail(`expected { after ${context}`);
    this.at++;
    const body = this.statements();
    const close = this.want("}");
    return this.node(start, { type: "Block", body, close });
  }

  private statements(): Stmt[] {
    const body: Stmt[] = [];
    while (this.token.kind !== "end" && !this.is("}", "case", "default")) {
      const s = this.statement();
      if (!s) break;
      body.push(s);
      if (!this.take(";") && !this.is("}")) this.fail("at end of statement");
    }
    return body;
  }

  private statement(): Stmt | null {
    const start = this.token;
    if (start.kind === "name" && this.tokens[this.at + 1].text === ":" && this.tokens[this.at + 1].kind === "op") {
      const label = this.name();
      this.at++;
      if (this.is("}")) return this.node(start, { type: "Labeled", label, body: this.node(this.token, { type: "Empty" }) });
      const body = this.statement();
      if (!body) this.fail("missing statement after label");
      return this.node(start, { type: "Labeled", label, body: body! });
    }
    if (start.kind !== "keyword") {
      if (this.is("{")) return this.block();
      if (this.is(";")) return this.node(start, { type: "Empty" });
      if (start.kind === "end" || (start.kind === "op" && !starters.has(start.text))) return null;
      return this.simple();
    }
    switch (start.text) {
      case "var":
      case "const":
      case "type":
        return this.declaration() as Stmt;
      case "if":
        return this.if();
      case "for":
        return this.for();
      case "switch":
        return this.switch();
      case "return": {
        this.at++;
        const values = this.is(";", "}") ? [] : this.expressions();
        return this.node(start, { type: "Return", values });
      }
      case "break":
      case "continue": {
        this.at++;
        const label = this.token.kind === "name" ? this.name() : undefined;
        return this.node(start, { type: start.text === "break" ? "Break" : "Continue", label });
      }
      case "fallthrough":
        this.at++;
        return this.node(start, { type: "Fallthrough" });
      case "defer": {
        this.at++;
        const call = this.expression();
        if (call.type === "Paren") refuse("expression in defer must not be parenthesized", call);
        return this.node(start, { type: "Defer", call });
      }
      case "func":
      case "map":
      case "struct":
      case "interface":
        return this.simple();
      case "go":
      case "select":
      case "goto":
      case "chan":
        return this.rejected();
      default:
        return null;
    }
  }

  private simple(): Stmt {
    const start = this.token;
    const targets = this.expressions();
    const { text } = this.token;
    if (this.is("++", "--")) {
      this.at++;
      if (targets.length > 1) refuse("syntax error: unexpected ++ at end of statement", start);
      return this.node(start, { type: "Assign", targets, operator: text, values: [] });
    }
    if (this.token.kind === "op" && assignments.has(text)) {
      this.at++;
      if (this.is("range")) return this.range(start, targets, text);
      const values = this.expressions();
      const [only] = values;
      if (text === ":=" && only.type === "Assert" && !only.to) return this.typeSwitchGuard(start, targets, only);
      return this.node(start, { type: "Assign", targets, operator: text, values });
    }
    if (this.is("<-")) this.rejected();
    if (targets.length > 1) this.fail("expected := or = or comma");
    return this.node(start, { type: "Expression", value: targets[0] });
  }

  private typeSwitchGuard(start: Token, targets: Expr[], guard: Expr): Stmt {
    if (targets.length > 1 || targets[0].type !== "Name") refuse(`syntax error: invalid variable name ${show(targets[0])} in type switch`, start);
    return this.node(start, { type: "Assign", targets, operator: ":=", values: [guard] });
  }

  private range(start: Token, targets: Expr[], operator: string): Stmt {
    this.want("range");
    const subject = this.expression();
    if (operator !== "=" && operator !== ":=") this.fail("expected for loop condition", start);
    if (targets.length > 2) refuse("range clause permits at most two iteration variables", targets[2], "compile");
    const body = this.node(this.token, { type: "Block", body: [], close: this.token }) as Block;
    return this.node(start, { type: "Range", targets, define: operator === ":=", subject, body });
  }

  /** The value of a condition, from the statement it was read as. */
  private condition(s: Stmt): Expr {
    if (s.type === "Expression") return s.value;
    if (s.type === "Assign" && s.operator === "=") {
      const side = (list: Expr[]) => {
        const text = list.map(show).join(", ");
        return list.length > 1 || (list[0].type !== "Name" && list[0].type !== "Literal") ? `(${text})` : text;
      };
      return this.fail(`cannot use assignment ${side(s.targets)} = ${side(s.values)} as value`, s);
    }
    if (s.type === "Assign")
      return this.fail(`cannot use ${s.targets.map(show).join(", ")} ${s.operator} ${s.values.map(show).join(", ")} as value`, s);
    return this.fail("cannot use this statement as value", s);
  }

  private head<T>(read: () => T): T {
    const { nesting } = this;
    this.nesting = -1;
    const result = read();
    this.nesting = nesting;
    return result;
  }

  private if(): Stmt {
    const start = this.next();
    const { init, test } = this.head(() => {
      if (this.is("{")) this.fail("missing condition in if statement");
      const first = this.is(";") ? undefined : this.initial("if");
      if (this.is("{")) return { init: undefined, test: this.condition(first!) };
      if (!this.is(";")) this.fail("expected {");
      const semi = this.next();
      if (this.is("{"))
        this.fail(semi.value === "semicolon" ? "missing condition in if statement" : `unexpected ${semi.value}, expected { after if clause`, semi);
      return { init: first, test: this.condition(this.simple()) };
    });
    const body = this.block("if clause");
    let otherwise: Stmt | undefined;
    if (this.take("else")) {
      if (this.is("if")) otherwise = this.if();
      else if (this.is("{")) otherwise = this.block();
      else this.fail("else must be followed by if or statement block");
    }
    return this.node(start, { type: "If", init, test, body, otherwise });
  }

  private initial(keyword: string): Stmt {
    if (this.is("var")) this.fail(`var declaration not allowed in ${keyword} initializer`);
    return this.simple();
  }

  private for(): Stmt {
    const start = this.next();
    const parts = this.head((): { init?: Stmt; test?: Expr; post?: Stmt } | Statement<"Range"> => {
      if (this.is("{")) return {};
      if (this.is("range")) return this.range(this.token, [], "=") as Statement<"Range">;
      const first = this.is(";") ? undefined : this.initial("for");
      if (first?.type === "Range") return first;
      if (this.is("{")) return { test: this.condition(first!) };
      if (!this.take(";")) this.fail("expected {");
      if (this.is("{")) this.fail("expected for loop condition");
      const test = this.is(";") ? undefined : this.condition(this.simple());
      this.want(";");
      const post = this.is("{") ? undefined : this.simple();
      if (post?.type === "Assign" && post.operator === ":=") this.fail("cannot declare in post statement of for loop", post);
      return { init: first, test, post };
    });
    const body = this.block("for clause");
    if ("type" in parts) return this.node(start, { ...parts, body, loc: start.loc, start: start.start });
    return this.node(start, { type: "For", ...parts, body });
  }

  private switch(): Stmt {
    const start = this.next();
    const { init, tag } = this.head((): { init?: Stmt; tag?: Stmt } => {
      if (this.is("{")) return {};
      const first = this.is(";") ? undefined : this.initial("switch");
      if (!this.take(";")) return { tag: first };
      return { init: first, tag: this.is("{") ? undefined : this.simple() };
    });
    if (!this.take("{")) this.fail("missing { after switch clause");
    const cases: Case[] = [];
    while (!this.is("}")) cases.push(this.case());
    this.at++;
    const guard = tag?.type === "Assign" && tag.operator === ":=" ? tag.values[0] : tag?.type === "Expression" ? tag.value : undefined;
    if (guard?.type === "Assert" && !guard.to) {
      const name = tag?.type === "Assign" ? (tag.targets[0] as Name) : undefined;
      return this.node(start, { type: "TypeSwitch", init, name, subject: guard.object, cases });
    }
    return this.node(start, { type: "Switch", init, tag: tag && this.condition(tag), cases });
  }

  private case(): Case {
    const start = this.token;
    let tests: Expr[] | null = null;
    if (this.take("case")) tests = this.expressions();
    else if (!this.take("default")) this.fail("expected case or default or }");
    this.want(":");
    return this.node(start, { tests, body: this.statements() });
  }

  // --------------------------------------------------------- expressions

  private expressions(): Expr[] {
    const list = [this.expression()];
    while (this.take(",")) list.push(this.expression());
    return list;
  }

  expression(level = 0): Expr {
    let left = this.unary();
    for (;;) {
      const { kind, text } = this.token;
      const own = kind === "op" ? (levels[text] ?? 0) : 0;
      if (own <= level) return left;
      this.at++;
      left = this.node(left, { type: "Binary", operator: text, left, right: this.expression(own) });
    }
  }

  private unary(): Expr {
    const start = this.token;
    if (start.kind === "op") {
      if (this.take("*")) return this.node(start, { type: "Star", value: this.unary() });
      if (unary.has(start.text)) {
        this.at++;
        return this.node(start, { type: "Unary", operator: start.text, value: this.unary() });
      }
      if (start.text === "<-") this.rejected();
    }
    return this.primary();
  }

  private operand(): Expr {
    const start = this.token;
    const { kind, text } = start;
    if (kind === "name") return this.name();
    if (kind === "int" || kind === "float" || kind === "rune" || kind === "string") {
      this.at++;
      return this.node(start, { type: "Literal", kind, text, constant: start.value });
    }
    if (this.take("(")) {
      this.nesting++;
      const value = this.expression();
      this.nesting--;
      this.want(")");
      return this.node(start, { type: "Paren", value });
    }
    if (this.take("func")) {
      const signature = this.signature();
      if (!this.is("{")) return this.node(start, { type: "FuncType", signature });
      const body = this.functionBody();
      return this.node(start, { type: "Function", fn: this.node(start, { name: "", signature, body }) });
    }
    if (this.startsPureType()) return this.typeExpr();
    return this.fail("expected expression");
  }

  private startsPureType(): boolean {
    return this.is("[", "map", "struct", "interface", "chan");
  }

  private primary(): Expr {
    const start = this.token;
    let e = this.operand();
    for (;;) {
      if (this.take(".")) {
        const at = this.token;
        if (at.kind === "name") {
          this.at++;
          e = this.node(start, { type: "Selector", object: e, name: at.text, at });
        } else if (this.take("(")) {
          const to = this.take("type") ? null : this.typeExpr();
          this.want(")");
          e = this.node(start, { type: "Assert", object: e, to });
        } else this.fail("expected name or (");
      } else if (this.is("[")) e = this.index(start, e);
      else if (this.is("(")) e = this.call(start, e);
      else if (this.is("{") && this.opensLiteral(e)) e = this.composite(start, e);
      else return e;
    }
  }

  private index(start: Token, object: Expr): Expr {
    this.at++;
    if (this.is("]")) this.fail("expected operand");
    this.nesting++;
    const parts: (Expr | undefined)[] = [];
    if (!this.is(":")) {
      const first = this.expression();
      if (!this.is(":")) {
        const indexes = [first];
        while (this.take(",")) if (!this.is("]")) indexes.push(this.expression());
        this.nesting--;
        if (!this.is("]")) this.fail("expected comma, : or ]");
        this.at++;
        return this.node(start, { type: "Index", object, indexes });
      }
      parts.push(first);
    } else parts.push(undefined);
    while (parts.length < 3 && this.take(":")) parts.push(this.is(":", "]") ? undefined : this.expression());
    if (parts.length === 3 && !parts[1]) refuse("middle index required in 3-index slice", this.token);
    if (parts.length === 3 && !parts[2]) refuse("final index required in 3-index slice", this.token);
    this.nesting--;
    this.want("]");
    return this.node(start, { type: "Slice", object, parts });
  }

  private call(start: Token, callee: Expr): Expr {
    this.at++;
    this.nesting++;
    const args: Expr[] = [];
    let spread = false;
    const close = this.list("argument list", ",", ")", () => {
      args.push(this.expression());
      spread = this.take("...");
      if (spread && !this.is(")", ",")) this.fail("in argument list; possibly missing comma or )");
    });
    this.nesting--;
    return this.node(start, { type: "Call", callee, args, spread, close });
  }

  private opensLiteral(e: Expr): boolean {
    if (e.type === "ArrayType" || e.type === "MapType" || e.type === "StructType") return true;
    if (this.nesting < 0) return false;
    const base = e.type === "Index" ? e.object : e;
    return base.type === "Name" || (base.type === "Selector" && base.object.type === "Name");
  }

  private composite(start: Token, typ: Expr | null): Composite {
    this.want("{");
    this.nesting++;
    const items: Item[] = [];
    const element = () => (this.is("{") ? this.composite(this.token, null) : this.expression());
    const close = this.list("composite literal", ",", "}", () => {
      const first = element();
      items.push(this.take(":") ? { key: first, value: element() } : { value: first });
    });
    this.nesting--;
    return this.node(start, { type: "Composite", typ, items, close });
  }

  /** Expressions up to the end of the code. */
  whole(): Expr[] {
    const list = this.expressions();
    this.take(";");
    if (this.token.kind !== "end") this.fail("at end of expression");
    return list;
  }
}

/** Runs a step that walks through nested source, which may be nested too deeply for the host. */
export function guarded<T>(step: () => T): T {
  try {
    return step();
  } catch (e) {
    if (!(e instanceof EngineError) && isHostOverflow(e)) limit("code", "The program is nested too deeply");
    throw e;
  }
}

export function parseFile(code: string, maxLength = Infinity): File {
  if (code.length > maxLength) limit("code", `The program is longer than ${maxLength} characters`);
  return guarded(() => new Parser(tokenize(code)).file());
}

/** Reads the expressions of `RunOptions.result`, numbered as if they stood on `line`. */
export const parseResult = (code: string, line: number): Expr[] => guarded(() => new Parser(tokenize(code, line)).whole());
