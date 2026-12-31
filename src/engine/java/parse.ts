import { EngineError, isHostOverflow, limit, unsupported } from "../errors";
import { type Position, syntaxError, type Token, tokenize } from "./tokens";

type At<T> = Position & T;

export type TypeNode = At<{
  /** Dotted for a nested type such as `Map.Entry`. */
  name: string;
  /** Null without `<...>`, empty for `<>`. */
  args: TypeNode[] | null;
  dims: number;
  wildcard?: "any" | "extends" | "super";
  bound?: TypeNode;
}>;

export interface TypeParameter {
  name: string;
  bounds: TypeNode[];
}

export type Expr = At<
  | { type: "Literal"; kind: "int" | "long" | "float" | "double" | "char" | "string" | "boolean" | "null"; value: number | bigint | string | boolean | null }
  | { type: "Name"; name: string }
  | { type: "Field"; object: Expr; name: string }
  | { type: "Index"; object: Expr; index: Expr }
  /** `object` is null for a call of an own method. */
  | { type: "Call"; object: Expr | null; name: string; args: Expr[]; given?: TypeNode[] | null }
  /** `this(...)` or `super(...)`. */
  | { type: "Constructor"; which: "this" | "super"; args: Expr[] }
  | { type: "New"; of: TypeNode; args: Expr[]; body: ClassNode | null; outer: Expr | null }
  | { type: "NewArray"; of: TypeNode; sizes: Expr[]; init: Expr | null }
  | { type: "ArrayInit"; items: Expr[] }
  | { type: "Unary"; operator: string; value: Expr }
  | { type: "Update"; operator: "++" | "--"; prefix: boolean; target: Expr }
  | { type: "Binary"; operator: string; left: Expr; right: Expr }
  | { type: "Assign"; operator: string; target: Expr; value: Expr }
  | { type: "Conditional"; test: Expr; then: Expr; otherwise: Expr }
  | { type: "Cast"; to: TypeNode; value: Expr }
  | { type: "InstanceOf"; value: Expr; pattern: Pattern }
  | { type: "Lambda"; params: LambdaParameter[]; body: Expr | Block }
  | { type: "MethodRef"; object: Expr | null; of: TypeNode | null; name: string }
  | { type: "This"; of: string }
  | { type: "Super"; of: string }
  | { type: "Switch"; subject: Expr; cases: Case[]; arrows: boolean }
  /** Only used by the compiler, for a value that is already known. */
  | { type: "Held"; code: unknown }
>;

export interface LambdaParameter extends Position {
  name: string;
  of: TypeNode | null;
}

/** `Circle c`, `Point(int x, var y)`, or a type alone after `instanceof`. */
export type Pattern = At<{ of: TypeNode | null; name: string | null; parts: Pattern[] | null }>;

export interface Case extends Position {
  /** Empty for `default`. */
  labels: Expr[];
  pattern: Pattern | null;
  guard: Expr | null;
  isDefault: boolean;
  body: Stmt[];
  /** `case 1 -> value;` */
  value: Expr | null;
}

export type Block = At<{ type: "Block"; body: Stmt[]; close: Position }>;

export interface Declarator extends Position {
  name: string;
  of: TypeNode | null;
  init: Expr | null;
}

export type Stmt =
  | Block
  | At<
      | { type: "Local"; variables: Declarator[]; isFinal: boolean }
      | { type: "LocalClass"; node: ClassNode }
      | { type: "Expression"; value: Expr }
      | { type: "If"; test: Expr; then: Stmt; otherwise: Stmt | null }
      | { type: "While"; test: Expr; body: Stmt }
      | { type: "DoWhile"; body: Stmt; test: Expr }
      | { type: "For"; init: Stmt[]; test: Expr | null; update: Expr[]; body: Stmt }
      | { type: "ForEach"; variable: Declarator; isFinal: boolean; iterable: Expr; body: Stmt }
      | { type: "Labeled"; label: string; body: Stmt }
      | { type: "Return"; value: Expr | null }
      | { type: "Break"; label: string | null }
      | { type: "Continue"; label: string | null }
      | { type: "Yield"; value: Expr }
      | { type: "Throw"; value: Expr }
      | { type: "Try"; body: Block; catches: Catch[]; last: Block | null }
      | { type: "Assert"; test: Expr; message: Expr | null }
      | { type: "Empty" }
    >;

export interface Catch extends Position {
  types: TypeNode[];
  name: string;
  body: Block;
}

export interface Parameter extends Position {
  name: string;
  of: TypeNode;
  isFinal: boolean;
}

export type Member =
  | At<{ type: "FieldNode"; modifiers: Set<string>; variables: Declarator[] }>
  | MethodNode
  | At<{ type: "Initializer"; isStatic: boolean; body: Block }>
  | ClassNode;

export type MethodNode = At<{
  type: "MethodNode";
  modifiers: Set<string>;
  typeParameters: TypeParameter[];
  /** Null for a constructor. */
  returns: TypeNode | null;
  name: string;
  /** Null for the compact constructor of a record. */
  params: Parameter[] | null;
  varargs: boolean;
  throws: TypeNode[];
  body: Block | null;
}>;

export type ClassNode = At<{
  type: "ClassNode";
  kind: "class" | "interface" | "enum" | "record";
  modifiers: Set<string>;
  name: string;
  typeParameters: TypeParameter[];
  parent: TypeNode | null;
  interfaces: TypeNode[];
  constants: At<{ name: string; args: Expr[]; body: ClassNode | null }>[];
  components: Parameter[];
  members: Member[];
}>;

export interface Program {
  imports: At<{ name: string; isStatic: boolean }>[];
  /** Fields, methods and classes at the top level. */
  members: Member[];
}

const primitives = ["int", "long", "double", "float", "boolean", "char", "byte", "short"];
const modifiers = new Set(
  "public private protected static final abstract default sealed non-sealed native synchronized transient volatile strictfp".split(" "),
);
const refused = new Set(["native", "synchronized", "transient", "volatile", "strictfp"]);
const levels = [["||"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<", "<=", ">", ">="], ["<<", ">>", ">>>"], ["+", "-"], ["*", "/", "%"]];
const assignments = new Set(["=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<=", ">>=", ">>>="]);

class Parser {
  private at = 0;

  /** In a library declaration, methods have no body. */
  constructor(
    private readonly tokens: Token[],
    private readonly library = false,
  ) {}

  // -------------------------------------------------------------- tokens

  private get token(): Token {
    return this.tokens[this.at];
  }

  private is(...texts: string[]): boolean {
    const { kind, text } = this.token;
    return (kind === "op" || kind === "keyword") && texts.includes(text);
  }

  private peek(offset: number): string {
    return this.tokens[Math.min(this.at + offset, this.tokens.length - 1)].text;
  }

  private word(text: string): boolean {
    return this.token.kind === "name" && this.token.text === text;
  }

  private take(text: string): boolean {
    if (!this.is(text)) return false;
    this.at++;
    return true;
  }

  private expect(text: string): void {
    if (!this.take(text)) this.missing(`'${text}' expected`);
  }

  /** What is missing belongs behind the token before. */
  private missing(message: string): never {
    if (this.token.kind === "end") return syntaxError("reached end of file while parsing", this.tokens[Math.max(0, this.at - 1)]);
    const before = this.tokens[this.at - 1];
    return syntaxError(message, before ? { loc: before.after } : this.token);
  }

  private illegal(): never {
    if (this.token.kind === "end") this.missing("");
    if (this.is("else")) syntaxError("illegal start of expression: 'else' without 'if'", this.token);
    return syntaxError("illegal start of expression", this.token);
  }

  private name(): string {
    if (this.token.kind !== "name") this.missing("<identifier> expected");
    return this.tokens[this.at++].text;
  }

  private node<T>(from: Position, fields: T): At<T> {
    const { end } = this.tokens[Math.max(0, this.at - 1)];
    return { start: from.start, end: Math.max(end, from.end), loc: from.loc, ...fields };
  }

  // --------------------------------------------------------------- types

  /** The index behind a type that starts at `from`, or -1. Never throws. */
  private skipType(from: number, depth = 0): number {
    const text = (i: number) => this.tokens[Math.min(i, this.tokens.length - 1)].text;
    let i = from;
    if (depth > 50) return -1;
    if (text(i) === "?") {
      i++;
      return text(i) === "extends" || text(i) === "super" ? this.skipType(i + 1, depth + 1) : i;
    }
    if (primitives.includes(text(i))) i++;
    else
      for (;;) {
        if (this.tokens[Math.min(i, this.tokens.length - 1)].kind !== "name") return -1;
        i++;
        if (text(i) === "<") {
          i++;
          if (text(i) !== ">")
            for (;;) {
              i = this.skipType(i, depth + 1);
              if (i < 0) return -1;
              if (text(i) !== "," && text(i) !== "&") break;
              i++;
            }
          if (text(i) !== ">") return -1;
          i++;
        }
        if (text(i) !== "." || this.tokens[i + 1].kind !== "name") break;
        i++;
      }
    while (text(i) === "[" && text(i + 1) === "]") i += 2;
    return i;
  }

  /** Only `new` may leave the arguments out, as in `new ArrayList<>()`. */
  private typeNode(isNew = false): TypeNode {
    const start = this.token;
    if (this.take("?")) {
      const wildcard = this.take("extends") ? "extends" : this.take("super") ? "super" : "any";
      return this.node(start, { name: "?", args: null, dims: 0, wildcard, ...(wildcard !== "any" && { bound: this.typeNode() }) });
    }
    if (this.is("@")) this.annotations();
    let name = "";
    let args: TypeNode[] | null = null;
    if (this.token.kind === "keyword" && (primitives.includes(this.token.text) || this.token.text === "void")) name = this.tokens[this.at++].text;
    else {
      name = this.name();
      args = this.typeArguments(isNew);
      while (this.is(".") && this.tokens[this.at + 1].kind === "name") {
        this.at++;
        name += `.${this.name()}`;
        args = this.typeArguments(isNew) ?? args;
      }
    }
    return this.node(start, { name, args, dims: this.dims() });
  }

  private dims(): number {
    let dims = 0;
    while (this.is("[") && this.peek(1) === "]") {
      this.at += 2;
      dims++;
    }
    return dims;
  }

  private typeArguments(isNew = false): TypeNode[] | null {
    if (!this.take("<")) return null;
    const args: TypeNode[] = [];
    if (!isNew || !this.is(">"))
      do args.push(this.typeNode());
      while (this.take(","));
    this.expect(">");
    return args;
  }

  private typeParameters(): TypeParameter[] {
    const out: TypeParameter[] = [];
    if (!this.take("<")) return out;
    do {
      const name = this.name();
      const bounds: TypeNode[] = [];
      if (this.take("extends"))
        do bounds.push(this.typeNode());
        while (this.take("&"));
      out.push({ name, bounds });
    } while (this.take(","));
    this.expect(">");
    return out;
  }

  private typeList(): TypeNode[] {
    const out: TypeNode[] = [];
    do out.push(this.typeNode());
    while (this.take(","));
    return out;
  }

  // -------------------------------------------------------- declarations

  program(): Program {
    const program: Program = { imports: [], members: [] };
    if (this.is("package")) unsupported("package", this.token);
    while (this.is("import", ";")) {
      const start = this.token;
      if (this.take(";")) {
        if (this.is("import")) syntaxError("extraneous semicolon", start);
        continue;
      }
      this.at++;
      const isStatic = this.take("static");
      if (this.word("module")) unsupported("import module", start);
      let name = this.name();
      while (this.take(".")) name += `.${this.take("*") ? "*" : this.name()}`;
      program.imports.push(this.node(start, { name, isStatic }));
      this.expect(";");
    }
    while (this.token.kind !== "end") {
      if (this.is("}")) syntaxError("class, interface, enum, or record expected", this.token);
      program.members.push(...this.member("", "class"));
    }
    return program;
  }

  private annotations(): Set<string> {
    const found = new Set<string>();
    while (this.is("@")) {
      const start = this.tokens[this.at++];
      const name = this.name();
      if (!["Override", "FunctionalInterface", "SuppressWarnings", "Deprecated", "SafeVarargs"].includes(name)) unsupported(`@${name}`, start);
      found.add(`@${name}`);
      if (this.is("(")) {
        const { close } = this.token;
        if (!close) this.missing("')' expected");
        this.at = close! + 1;
      }
    }
    return found;
  }

  private modifiers(): Set<string> {
    const found = new Set<string>();
    for (;;) {
      if (this.is("@")) for (const a of this.annotations()) found.add(a);
      const { text } = this.token;
      const isSealed = text === "sealed" || (text === "non" && this.peek(1) === "-" && this.peek(2) === "sealed");
      if (!modifiers.has(text) && !isSealed) return found;
      // `default` also starts a case, and `sealed` may be an ordinary name.
      if (text === "default" && [":", "->"].includes(this.peek(1))) return found;
      if (text === "sealed" && !["interface", "class", "abstract"].includes(this.peek(1))) return found;
      if (refused.has(text)) unsupported(text, this.token);
      if (found.has(text)) syntaxError("repeated modifier", this.token);
      found.add(text === "non" ? "non-sealed" : text);
      this.at += text === "non" ? 3 : 1;
    }
  }

  private startsClass(): boolean {
    if (this.is("class", "interface", "enum")) return true;
    return this.word("record") && this.tokens[this.at + 1].kind === "name" && ["(", "<"].includes(this.peek(2));
  }

  private member(owner: string, kind: ClassNode["kind"]): Member[] {
    const start = this.token;
    if (this.take(";")) return [];
    const modifiers = this.modifiers();
    if (this.startsClass()) return [this.class(modifiers, start)];
    if (this.is("{") && owner) return [this.node(start, { type: "Initializer", isStatic: modifiers.has("static"), body: this.block() })];
    const typeParameters = this.typeParameters();
    const isCompact = kind === "record" && this.token.text === owner && this.peek(1) === "{";
    if (this.token.kind === "name" && owner && (this.peek(1) === "(" || isCompact)) {
      if (this.token.text !== owner) syntaxError("invalid method declaration; return type required", this.token);
      return [this.method(start, modifiers, typeParameters, null, isCompact)];
    }
    if (!owner && this.token.kind === "name" && this.peek(1) === "(") syntaxError("invalid method declaration; return type required", this.token);
    if (this.token.kind !== "name" && !primitives.includes(this.token.text) && this.token.text !== "void")
      this.token.kind === "end"
        ? this.missing("")
        : syntaxError(owner ? "illegal start of type" : "class, interface, enum, or record expected", this.token);
    const type = this.typeNode();
    if (this.tokens[this.at + 1].text === "(" && this.token.kind === "name") return [this.method(start, modifiers, typeParameters, type, false)];
    const variables = this.declarators(type);
    this.expect(";");
    return [this.node(start, { type: "FieldNode", modifiers, variables })];
  }

  private method(start: Token, modifiers: Set<string>, typeParameters: TypeParameter[], returns: TypeNode | null, compact: boolean): MethodNode {
    const name = this.name();
    const { params, varargs } = compact ? { params: null, varargs: false } : this.parameters();
    if (returns) returns.dims += this.dims();
    const throws = this.take("throws") ? this.typeList() : [];
    const head = this.node(start, {});
    let body: Block | null = null;
    if (this.is("{")) body = this.block();
    else if (!this.take(";")) this.missing(this.library ? "';' expected" : "'{' or ';' expected");
    return { ...head, type: "MethodNode", modifiers, typeParameters, returns, name, params, varargs, throws, body };
  }

  private parameters(): { params: Parameter[]; varargs: boolean } {
    const params: Parameter[] = [];
    let varargs = false;
    this.expect("(");
    if (!this.is(")"))
      do {
        const start = this.token;
        if (varargs) syntaxError("varargs parameter must be the last parameter", start);
        const isFinal = this.modifiers().has("final");
        const of = this.typeNode();
        if (this.take("...")) {
          varargs = true;
          of.dims++;
        }
        const name = this.name();
        of.dims += this.dims();
        params.push(this.node(start, { name, of, isFinal }));
      } while (this.take(","));
    this.expect(")");
    return { params, varargs };
  }

  private class(modifiers: Set<string>, start: Token = this.token): ClassNode {
    const kind = this.tokens[this.at++].text as ClassNode["kind"];
    const name = this.name();
    const typeParameters = this.typeParameters();
    const components = kind === "record" ? this.parameters().params : [];
    let parent: TypeNode | null = null;
    let interfaces: TypeNode[] = [];
    if (this.take("extends"))
      if (kind === "interface") interfaces = this.typeList();
      else if (kind !== "class") this.missing("'{' expected");
      else parent = this.typeNode();
    if (this.take("implements")) interfaces = this.typeList();
    if (this.word("permits")) {
      this.at++;
      this.typeList();
    }
    const head = this.node(start, {});
    const { constants, members } = this.classBody(name, kind);
    return { ...head, type: "ClassNode", kind, modifiers, name, typeParameters, parent, interfaces, constants, components, members };
  }

  private classBody(name: string, kind: ClassNode["kind"]): Pick<ClassNode, "constants" | "members"> {
    this.expect("{");
    const constants: ClassNode["constants"] = [];
    if (kind === "enum") {
      while (this.token.kind === "name") {
        const start = this.token;
        const constant = this.name();
        const args = this.is("(") ? this.arguments() : [];
        const body = this.is("{") ? this.anonymous(start) : null;
        constants.push(this.node(start, { name: constant, args, body }));
        if (!this.take(",")) break;
      }
      if (!this.is("}")) this.expect(";");
    }
    const members: Member[] = [];
    while (!this.is("}")) {
      if (this.token.kind === "end") this.missing("");
      members.push(...this.member(name, kind));
    }
    this.at++;
    return { constants, members };
  }

  private anonymous(start: Token): ClassNode {
    const { members } = this.classBody(" ", "class");
    return this.node(start, {
      type: "ClassNode",
      kind: "class",
      modifiers: new Set<string>(),
      name: "",
      typeParameters: [],
      parent: null,
      interfaces: [],
      constants: [],
      components: [],
      members,
    });
  }

  private declarators(type: TypeNode): Declarator[] {
    const out: Declarator[] = [];
    do {
      const start = this.token;
      const name = this.name();
      const dims = this.dims();
      const isVar = type.name === "var" && !type.args;
      if (isVar && (dims || type.dims)) syntaxError("'var' is not allowed as an element type of an array", start);
      const init = this.take("=") ? this.initializer() : null;
      out.push(this.node(start, { name, of: isVar ? null : { ...type, dims: type.dims + dims }, init }));
      if (isVar && this.is(",")) syntaxError("'var' is not allowed in a compound declaration", this.token);
    } while (this.take(","));
    return out;
  }

  private initializer(): Expr {
    const start = this.token;
    if (!this.take("{")) return this.expression();
    const items: Expr[] = [];
    while (!this.is("}")) {
      items.push(this.initializer());
      if (!this.take(",")) break;
    }
    this.expect("}");
    return this.node(start, { type: "ArrayInit", items });
  }

  // ---------------------------------------------------------- statements

  private block(): Block {
    const start = this.token;
    this.expect("{");
    const body: Stmt[] = [];
    while (!this.is("}")) {
      if (this.token.kind === "end") this.missing("");
      body.push(this.statement(true));
    }
    const close = this.tokens[this.at++];
    return this.node(start, { type: "Block" as const, body, close });
  }

  private statement(inBlock = false): Stmt {
    const start = this.token;
    if (this.is("{")) return this.block();
    if (this.take(";")) return this.node(start, { type: "Empty" });
    if (start.kind === "keyword") {
      const known = this.keywordStatement(start);
      if (known) return known;
    }
    if (start.kind === "name" && this.peek(1) === ":") {
      this.at += 2;
      return this.node(start, { type: "Labeled", label: start.text, body: this.statement() });
    }
    if (this.word("yield") && !["=", ".", "++", "--", "[", "+="].includes(this.peek(1))) {
      this.at++;
      const value = this.expression();
      this.expect(";");
      return this.node(start, { type: "Yield", value });
    }
    if (this.is("final", "abstract", "static", "@") || this.startsClass()) {
      const modifiers = this.modifiers();
      if (this.startsClass()) {
        if (!inBlock) syntaxError("class, interface, enum and record declarations not allowed here", start);
        return this.node(start, { type: "LocalClass", node: this.class(modifiers, start) });
      }
      if (modifiers.has("static") || modifiers.has("abstract")) this.illegal();
      return this.local(start, true, inBlock);
    }
    if (this.startsLocal()) return this.local(start, false, inBlock);
    const value = this.expression();
    if (!["Assign", "Update", "Call", "New", "Constructor"].includes(value.type)) syntaxError("not a statement", value);
    this.expect(";");
    return this.node(start, { type: "Expression", value });
  }

  private startsLocal(): boolean {
    const end = this.skipType(this.at);
    return end > 0 && this.tokens[end].kind === "name" && this.tokens[end].text !== "instanceof";
  }

  private local(start: Token, isFinal: boolean, inBlock: boolean): Stmt {
    const variables = this.declarators(this.typeNode());
    if (!inBlock) syntaxError("variable declaration not allowed here", start);
    this.expect(";");
    return this.node(start, { type: "Local", variables, isFinal });
  }

  private condition(): Expr {
    this.expect("(");
    const test = this.expression();
    this.expect(")");
    return test;
  }

  private keywordStatement(start: Token): Stmt | null {
    switch (start.text) {
      case "if": {
        this.at++;
        const test = this.condition();
        const then = this.statement();
        const otherwise = this.take("else") ? this.statement() : null;
        return this.node(start, { type: "If", test, then, otherwise });
      }
      case "while": {
        this.at++;
        const test = this.condition();
        return this.node(start, { type: "While", test, body: this.statement() });
      }
      case "do": {
        this.at++;
        const body = this.statement();
        this.expect("while");
        const test = this.condition();
        this.expect(";");
        return this.node(start, { type: "DoWhile", body, test });
      }
      case "for":
        this.at++;
        return this.for(start);
      case "return": {
        this.at++;
        const value = this.is(";") ? null : this.expression();
        this.expect(";");
        return this.node(start, { type: "Return", value });
      }
      case "break":
      case "continue": {
        this.at++;
        const label = this.token.kind === "name" ? this.name() : null;
        this.expect(";");
        return this.node(start, { type: start.text === "break" ? "Break" : "Continue", label });
      }
      case "throw": {
        this.at++;
        const value = this.expression();
        this.expect(";");
        return this.node(start, { type: "Throw", value });
      }
      case "try":
        this.at++;
        return this.try(start);
      case "switch": {
        const value = this.switch();
        // `switch (x) { ... }.foo()` is not a thing anyone writes.
        return this.node(start, { type: "Expression", value });
      }
      case "assert": {
        this.at++;
        const test = this.expression();
        const message = this.take(":") ? this.expression() : null;
        this.expect(";");
        return this.node(start, { type: "Assert", test, message });
      }
      case "else":
        return syntaxError("'else' without 'if'", start);
      case "catch":
      case "finally":
        return syntaxError(`'${start.text}' without 'try'`, start);
      case "case":
      case "default":
        return syntaxError(`orphaned ${start.text}`, start);
      case "synchronized":
        return unsupported("synchronized", start);
      default:
        return null;
    }
  }

  private for(start: Token): Stmt {
    this.expect("(");
    const from = this.token;
    const isFinal = this.modifiers().has("final");
    if (isFinal || this.startsLocal()) {
      const type = this.typeNode();
      const at = this.token;
      if (this.peek(1) === ":") {
        const name = this.name();
        this.at++;
        const isVar = type.name === "var" && !type.args;
        const variable = this.node(at, { name, of: isVar ? null : type, init: null });
        const iterable = this.expression();
        this.expect(")");
        return this.node(start, { type: "ForEach", variable, isFinal, iterable, body: this.statement() });
      }
      const variables = this.declarators(type);
      this.expect(";");
      return this.forRest(start, [this.node(from, { type: "Local", variables, isFinal })]);
    }
    const init: Stmt[] = this.is(";") ? [] : this.expressionList().map((value) => this.node(value, { type: "Expression", value }));
    this.expect(";");
    return this.forRest(start, init);
  }

  private forRest(start: Token, init: Stmt[]): Stmt {
    const test = this.is(";") ? null : this.expression();
    this.expect(";");
    const update = this.is(")") ? [] : this.expressionList();
    this.expect(")");
    return this.node(start, { type: "For", init, test, update, body: this.statement() });
  }

  private expressionList(): Expr[] {
    const out: Expr[] = [];
    do {
      out.push(this.expression());
      if (!["Assign", "Update", "Call", "New"].includes(out.at(-1)!.type)) syntaxError("not a statement", out.at(-1));
    } while (this.take(","));
    return out;
  }

  private try(start: Token): Stmt {
    if (this.is("(")) unsupported("try-with-resources", start);
    const body = this.block();
    const catches: Catch[] = [];
    while (this.is("catch")) {
      const from = this.tokens[this.at++];
      this.expect("(");
      this.modifiers();
      const types = [this.typeNode()];
      while (this.take("|")) types.push(this.typeNode());
      const name = this.name();
      this.expect(")");
      const head = this.node(from, {});
      catches.push({ ...head, types, name, body: this.block() });
    }
    const last = this.take("finally") ? this.block() : null;
    if (!catches.length && !last) syntaxError("'try' without 'catch', 'finally' or resource declarations", start);
    return this.node(start, { type: "Try", body, catches, last });
  }

  private switch(): Expr {
    const start = this.tokens[this.at++];
    const subject = this.condition();
    const cases: Case[] = [];
    this.expect("{");
    let arrows: boolean | null = null;
    while (!this.is("}")) {
      const from = this.token;
      let labels: Expr[] = [];
      let pattern: Pattern | null = null;
      let guard: Expr | null = null;
      let isDefault = false;
      if (this.take("default")) isDefault = true;
      else {
        if (!this.take("case")) this.missing("case, default, or '}' expected");
        if (this.startsPattern()) {
          pattern = this.pattern();
          if (this.word("when")) {
            this.at++;
            guard = this.expression();
          }
        } else
          do {
            if (this.take("default")) isDefault = true;
            else labels.push(this.conditional());
          } while (this.take(","));
      }
      const isArrow = this.is("->");
      if (!isArrow && !this.is(":")) this.missing("':' or '->' expected");
      if (arrows !== null && arrows !== isArrow) syntaxError("different case kinds used in the switch", from);
      arrows = isArrow;
      this.at++;
      const head = this.node(from, {});
      const body: Stmt[] = [];
      let value: Expr | null = null;
      if (!isArrow) while (!this.is("case", "default", "}")) body.push(this.statement(true));
      else if (this.is("{", "throw")) body.push(this.statement());
      else {
        value = this.expression();
        this.expect(";");
      }
      cases.push({ ...head, labels, pattern, guard, isDefault, body, value });
    }
    this.at++;
    return this.node(start, { type: "Switch", subject, cases, arrows: arrows ?? false });
  }

  private startsPattern(): boolean {
    const end = this.skipType(this.at);
    if (end < 0) return false;
    const next = this.tokens[end];
    return next.kind === "name" || (next.text === "(" && ["->", ":", "when", "&&", ")", ","].includes(this.tokens[(next.close ?? end) + 1]?.text) && this.token.kind === "name");
  }

  private pattern(): Pattern {
    const start = this.token;
    this.modifiers();
    const isVar = this.word("var") && this.tokens[this.at + 1].kind === "name";
    const of = this.typeNode();
    let parts: Pattern[] | null = null;
    if (this.take("(")) {
      parts = [];
      if (!this.is(")"))
        do parts.push(this.pattern());
        while (this.take(","));
      this.expect(")");
    }
    const name = !parts && this.token.kind === "name" && !this.word("when") ? this.name() : null;
    return this.node(start, { of: isVar ? null : of, name, parts });
  }

  // --------------------------------------------------------- expressions

  expression(): Expr {
    const start = this.token;
    const lambda = this.lambda();
    if (lambda) return lambda;
    const target = this.conditional();
    const operator = this.operator();
    if (!assignments.has(operator)) return target;
    this.at += this.width(operator);
    return this.node(start, { type: "Assign", operator, target, value: this.expression() });
  }

  /** The operator at this place, with `>` `>` joined to `>>`. */
  private operator(): string {
    const { kind, text, end } = this.token;
    if (kind !== "op") return "";
    if (text !== ">") return text;
    let joined = text;
    let last = end;
    for (let i = this.at + 1; joined.length < 4 && (this.tokens[i].text === ">" || this.tokens[i].text === ">="); i++) {
      if (this.tokens[i].start !== last) break;
      joined += this.tokens[i].text;
      last = this.tokens[i].end;
      if (joined.endsWith("=")) break;
    }
    return joined;
  }

  private width(operator: string): number {
    return operator.startsWith(">>") ? operator.replace("=", "").length : 1;
  }

  private lambda(): Expr | null {
    const start = this.token;
    const params: LambdaParameter[] = [];
    if (start.kind === "name" && this.peek(1) === "->") {
      this.at += 2;
      params.push({ start: start.start, end: start.end, loc: start.loc, name: start.text, of: null });
    } else if (start.text === "(" && start.close && this.tokens[start.close + 1].text === "->") {
      this.at++;
      if (!this.is(")"))
        do {
          const from = this.token;
          this.modifiers();
          const typed = this.peek(1) !== "," && this.peek(1) !== ")";
          const isVar = this.word("var");
          const of = typed ? this.typeNode() : null;
          params.push(this.node(from, { name: this.name(), of: isVar ? null : of }));
        } while (this.take(","));
      this.expect(")");
      this.at++;
    } else return null;
    const body = this.is("{") ? this.block() : this.expression();
    return this.node(start, { type: "Lambda", params, body });
  }

  private conditional(): Expr {
    const start = this.token;
    const test = this.binary(0);
    if (!this.take("?")) return test;
    const then = this.lambda() ?? this.expression();
    this.expect(":");
    const otherwise = this.lambda() ?? this.conditional();
    return this.node(start, { type: "Conditional", test, then, otherwise });
  }

  private binary(level: number): Expr {
    if (level === levels.length) return this.unary();
    const start = this.token;
    let left = this.binary(level + 1);
    for (;;) {
      if (level === 6 && this.take("instanceof")) {
        this.modifiers();
        left = this.node(start, { type: "InstanceOf", value: left, pattern: this.pattern() });
        continue;
      }
      const operator = this.operator();
      if (!levels[level].includes(operator)) return left;
      this.at += this.width(operator);
      left = this.node(start, { type: "Binary", operator, left, right: this.binary(level + 1) });
    }
  }

  private unary(): Expr {
    const start = this.token;
    if (this.is("++", "--")) {
      this.at++;
      const target = this.unary();
      return this.node(start, { type: "Update", operator: start.text as "++", prefix: true, target });
    }
    if (this.is("-", "+", "!", "~")) {
      this.at++;
      const next = this.token;
      if (start.text === "-" && (next.kind === "int" || next.kind === "long") && this.peek(1) !== ".") {
        this.at++;
        const value = -(next.value as bigint);
        return this.node(start, { type: "Literal", kind: next.kind, value: next.kind === "int" ? Number(value) | 0 : BigInt.asIntN(64, value) });
      }
      return this.node(start, { type: "Unary", operator: start.text, value: this.unary() });
    }
    if (this.is("(")) {
      const end = this.castEnd();
      if (end) {
        this.at++;
        const to = this.typeNode();
        if (this.is("&")) unsupported("casts to several types", start);
        this.expect(")");
        const value = this.lambda() ?? this.unary();
        return this.node(start, { type: "Cast", to, value });
      }
    }
    let value = this.primary();
    while (this.is("++", "--")) value = this.node(start, { type: "Update", operator: this.tokens[this.at++].text as "++", prefix: false, target: value });
    return value;
  }

  private castEnd(): boolean {
    const end = this.skipType(this.at + 1);
    if (end < 0 || (this.tokens[end].text !== ")" && this.tokens[end].text !== "&")) return false;
    if (primitives.includes(this.peek(1)) && this.tokens[end - 1].text !== "]") return true;
    const { kind, text } = this.tokens[(this.token.close ?? end) + 1];
    if (kind === "op") return text === "(" || text === "!" || text === "~";
    return kind === "keyword" ? ["new", "this", "super", "switch", "true", "false", "null", ...primitives].includes(text) : kind !== "end";
  }

  private arguments(): Expr[] {
    this.expect("(");
    const args: Expr[] = [];
    if (!this.is(")"))
      do args.push(this.expression());
      while (this.take(","));
    if (!this.is(")")) this.missing("')' or ',' expected");
    this.at++;
    return args;
  }

  private primary(): Expr {
    const start = this.token;
    let value = this.atom();
    for (;;) {
      if (this.take(".")) {
        if (this.is("new")) {
          const made = this.new(this.token, value);
          value = { ...made, start: start.start, loc: start.loc };
        } else if (this.take("this")) value = this.node(start, { type: "This", of: this.nameOf(value) });
        else if (this.take("super")) value = this.node(start, { type: "Super", of: this.nameOf(value) });
        else if (this.is("class")) unsupported("class literals", start);
        else {
          const given = this.typeArguments();
          const name = this.name();
          value = this.is("(")
            ? this.node(start, { type: "Call", object: value, name, args: this.arguments(), given })
            : this.node(start, { type: "Field", object: value, name });
        }
      } else if (this.is("[")) {
        this.at++;
        const index = this.expression();
        this.expect("]");
        value = this.node(start, { type: "Index", object: value, index });
      } else if (this.take("::")) {
        this.typeArguments();
        const name = this.take("new") ? "new" : this.name();
        value = this.node(start, { type: "MethodRef", object: value, of: null, name });
      } else {
        if (value.type === "Super") syntaxError("'.' expected", this.token);
        return value;
      }
    }
  }

  private nameOf(value: Expr): string {
    return value.type === "Name" ? value.name : value.type === "Field" ? `${this.nameOf(value.object)}.${value.name}` : this.illegal();
  }

  private atom(): Expr {
    const start = this.token;
    const literal = (kind: Extract<Expr, { type: "Literal" }>["kind"], value: number | bigint | string | boolean | null): Expr => {
      this.at++;
      return this.node(start, { type: "Literal", kind, value });
    };
    switch (start.kind) {
      case "int":
        if (start.value === 1n << 31n) syntaxError("integer number too large", start);
        return literal("int", Number(start.value));
      case "long":
        if (start.value === 1n << 63n) syntaxError("integer number too large", start);
        return literal("long", start.value!);
      case "float":
      case "double":
      case "char":
      case "string":
        return literal(start.kind, start.value!);
      case "name": {
        // `String[]::new` and `List<String>::new` start like an expression.
        if (this.peek(1) === "[" || this.peek(1) === "<") {
          const ref = this.typeRef(start);
          if (ref) return ref;
        }
        const name = this.name();
        if (this.is("(")) return this.node(start, { type: "Call", object: null, name, args: this.arguments() });
        return this.node(start, { type: "Name", name });
      }
      case "op":
        if (this.take("(")) {
          const value = this.expression();
          this.expect(")");
          return { ...value, start: start.start, loc: start.loc, end: this.tokens[this.at - 1].end };
        }
        return this.illegal();
      case "end":
        return this.missing("");
    }
    switch (start.text) {
      case "true":
      case "false":
        return literal("boolean", start.text === "true");
      case "null":
        return literal("null", null);
      case "this":
      case "super":
        this.at++;
        if (this.is("(")) return this.node(start, { type: "Constructor", which: start.text, args: this.arguments() });
        return this.node(start, { type: start.text === "this" ? "This" : "Super", of: "" });
      case "new":
        return this.new(start, null);
      case "switch":
        return this.switch();
    }
    if (primitives.includes(start.text)) {
      const ref = this.typeRef(start);
      if (ref) return ref;
      if (this.peek(1) === "." && this.peek(2) === "class") unsupported("class literals", start);
    }
    return this.illegal();
  }

  private typeRef(start: Token): Expr | null {
    const end = this.skipType(this.at);
    if (end < 0 || this.tokens[end].text !== "::") return null;
    const of = this.typeNode();
    this.at++;
    const name = this.take("new") ? "new" : this.name();
    return this.node(start, { type: "MethodRef", object: null, of, name });
  }

  private new(start: Token, outer: Expr | null): Expr {
    this.at++;
    const of = this.typeNode(true);
    if (this.is("(")) {
      const args = this.arguments();
      const body = this.is("{") ? this.anonymous(start) : null;
      return this.node(start, { type: "New", of, args, body, outer });
    }
    if (of.dims) {
      if (!this.is("{")) this.missing("array dimension missing");
      return this.node(start, { type: "NewArray", of, sizes: [], init: this.initializer() });
    }
    const sizes: Expr[] = [];
    while (this.is("[") && this.peek(1) !== "]") {
      this.at++;
      sizes.push(this.expression());
      this.expect("]");
    }
    if (!sizes.length) this.missing("'(' or '[' expected");
    of.dims = sizes.length + this.dims();
    if (this.is("{")) syntaxError("array creation with both dimension expression and initialization is illegal", this.token);
    return this.node(start, { type: "NewArray", of, sizes, init: null });
  }

  finished(): boolean {
    return this.token.kind === "end";
  }

  resultBlock(): Block | null {
    return this.is("{") ? this.block() : null;
  }
}

function guarded<T>(parse: () => T): T {
  try {
    return parse();
  } catch (e) {
    if (!(e instanceof EngineError) && isHostOverflow(e)) limit("code", "The program is nested too deeply");
    throw e;
  }
}

export function parseProgram(code: string, maxLength: number): Program {
  if (code.length > maxLength) limit("code", `The program is longer than ${maxLength} characters`);
  return guarded(() => new Parser(tokenize(code)).program());
}

export const parseLibrary = (code: string): Program => new Parser(tokenize(code), true).program();

/** Reads one expression, or a block, numbered as if it stood on `line`. */
export function parseResult(code: string, line: number): Expr | Block {
  return guarded(() => {
    const parser = new Parser(tokenize(code, line));
    const result = parser.resultBlock() ?? parser.expression();
    return parser.finished() ? result : syntaxError("expected one expression", result);
  });
}
