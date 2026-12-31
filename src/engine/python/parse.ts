import { EngineError, isHostOverflow, limit, unsupported } from "../errors";
import { type FormatPart, type Position, syntaxError, type Token, tokenize } from "./tokens";

type Node<T> = Position & T;

export type Constant = null | boolean | bigint | number | string;

export type Expr = Node<
  | { type: "Constant"; value: Constant }
  | { type: "Name"; name: string }
  | { type: "Format"; parts: (string | Field)[] }
  | { type: "Tuple"; items: Expr[] }
  | { type: "List"; items: Expr[] }
  | { type: "Set"; items: Expr[] }
  /** A null key marks `**mapping`. */
  | { type: "Dict"; entries: [Expr | null, Expr][] }
  | { type: "Starred"; value: Expr }
  | { type: "Unary"; operator: string; value: Expr }
  | { type: "Binary"; operator: string; left: Expr; right: Expr }
  | { type: "Logical"; operator: "and" | "or"; left: Expr; right: Expr }
  | { type: "Compare"; left: Expr; rest: { operator: string; right: Expr }[] }
  | { type: "Conditional"; test: Expr; then: Expr; otherwise: Expr }
  | { type: "Lambda"; fn: FunctionCode }
  | { type: "Call"; callee: Expr; args: Argument[] }
  | { type: "Attribute"; object: Expr; name: string }
  | { type: "Subscript"; object: Expr; index: Expr }
  | { type: "Slice"; from?: Expr; to?: Expr; step?: Expr }
  | { type: "Walrus"; target: Expr; value: Expr }
  | Comprehension
>;

export interface Field {
  value: Expr;
  conversion: string;
  spec: (string | Field)[];
}

export interface Argument {
  /** `*values` or `**mapping`. */
  spread?: "*" | "**";
  name?: string;
  value: Expr;
}

export interface Clause {
  target: Expr;
  iterable: Expr;
  tests: Expr[];
}

export interface Comprehension {
  type: "Comprehension";
  kind: "list" | "set" | "dict" | "generator";
  element: Expr;
  /** The value of a dict comprehension. */
  value?: Expr;
  clauses: Clause[];
}

export interface Parameter {
  name: string;
  kind: "positional" | "normal" | "rest" | "keyword" | "keywords";
  default?: Expr;
}

export interface FunctionCode {
  name: string;
  parameters: Parameter[];
  body: Stmt[] | Expr;
  names: Names;
}

/** Python decides before running which names belong to a function. */
export interface Names {
  locals: Set<string>;
  globals: Set<string>;
  nonlocals: Set<string>;
}

export type Pattern = Node<
  | { type: "Value"; value: Expr }
  /** Without a name it is `_`. */
  | { type: "Capture"; name?: string; pattern?: Pattern }
  | { type: "Sequence"; items: Pattern[] }
  | { type: "Rest"; name?: string }
  | { type: "Either"; options: Pattern[] }
>;

export type Handler = Node<{ error?: Expr; name?: string; body: Stmt[] }>;

export type Stmt = Node<
  | { type: "Expression"; value: Expr }
  | { type: "Assign"; targets: Expr[]; value: Expr }
  | { type: "Augmented"; target: Expr; operator: string; value: Expr }
  | { type: "If"; test: Expr; body: Stmt[]; otherwise: Stmt[] }
  | { type: "While"; test: Expr; body: Stmt[]; otherwise: Stmt[] }
  | { type: "For"; target: Expr; iterable: Expr; body: Stmt[]; otherwise: Stmt[] }
  | { type: "Match"; subject: Expr; cases: { pattern: Pattern; guard?: Expr; body: Stmt[] }[] }
  | { type: "Break" | "Continue" | "Pass" }
  | { type: "Return"; value?: Expr }
  | { type: "Function"; fn: FunctionCode; decorators: Expr[] }
  | { type: "Class"; name: string; bases: Expr[]; body: Stmt[]; decorators: Expr[] }
  | { type: "Try"; body: Stmt[]; handlers: Handler[]; otherwise: Stmt[]; last: Stmt[] }
  | { type: "Raise"; value?: Expr; cause?: Expr }
  | { type: "Delete"; targets: Expr[] }
  | { type: "Assert"; test: Expr; message?: Expr }
  | { type: "Import"; module: string; name: string; as: string }
  | { type: "Imports"; items: Stmt[] }
>;

interface Context extends Names {
  kind: "module" | "function" | "class";
  parent: Context | null;
  loops: number;
  seen: Set<string>;
  /** `nonlocal` names of inner functions that still need an owner. */
  wanted: { name: string; at: Token }[];
}

const newContext = (kind: Context["kind"], parent: Context | null): Context => ({
  kind,
  parent,
  loops: 0,
  seen: new Set(),
  wanted: [],
  locals: new Set(),
  globals: new Set(),
  nonlocals: new Set(),
});

const comparisons = new Set(["<", "<=", ">", ">=", "==", "!=", "in", "not in", "is", "is not"]);
const levels: string[][] = [["|"], ["^"], ["&"], ["<<", ">>"], ["+", "-"], ["*", "/", "//", "%", "@"]];

/** What an expression is called in "cannot assign to ...". */
function kindOf(e: Expr): string {
  switch (e.type) {
    case "Constant":
      return e.value === null ? "None" : e.value === true ? "True" : e.value === false ? "False" : "literal";
    case "Format":
      return "f-string expression";
    case "Call":
      return "function call";
    case "Compare":
      return "comparison";
    case "Conditional":
      return "conditional expression";
    case "Lambda":
      return "lambda";
    case "Dict":
      return "dict literal";
    case "Set":
      return "set display";
    case "Tuple":
      return "tuple";
    case "List":
      return "list";
    case "Walrus":
      return "named expression";
    case "Comprehension":
      return e.kind === "generator" ? "generator expression" : `${e.kind} comprehension`;
    default:
      return "expression";
  }
}

class Parser {
  private at = 0;
  private className = "";

  constructor(
    private tokens: Token[],
    private context: Context,
  ) {}

  // -------------------------------------------------------------- tokens

  private get token(): Token {
    return this.tokens[this.at];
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

  private expect(text: string): void {
    if (!this.take(text)) this.invalid();
  }

  private invalid(): never {
    if (this.is("yield", "await", "async", "with")) return unsupported(this.token.text, this.token);
    if (this.token.kind === "indent") return syntaxError("unexpected indent", this.token);
    if (this.is("=")) return syntaxError("invalid syntax. Maybe you meant '==' or ':=' instead of '='?", this.token);
    return syntaxError("invalid syntax", this.token);
  }

  private name(): string {
    if (this.token.kind !== "name") this.invalid();
    const { text } = this.tokens[this.at++];
    return this.mangle(text);
  }

  /** `__name` inside a class is private to it. */
  private mangle(name: string): string {
    const owner = this.className.replace(/^_+/, "");
    return owner && name.startsWith("__") && !name.endsWith("__") ? `_${owner}${name}` : name;
  }

  private node<T>(from: Position, fields: T): Node<T> {
    const { end } = this.tokens[Math.max(0, this.at - 1)];
    return { start: from.start, end: Math.max(end, from.end), loc: from.loc, ...fields };
  }

  // ---------------------------------------------------------- statements

  program(): Stmt[] {
    const body: Stmt[] = [];
    while (this.token.kind !== "end") body.push(...this.statement());
    this.finish();
    return body;
  }

  /** Hands unmet `nonlocal` names to the function around this one. */
  private finish(): void {
    const { wanted, parent, kind, locals } = this.context;
    for (const w of wanted) {
      if (kind === "function" && locals.has(w.name)) continue;
      if (!parent) syntaxError(`no binding for nonlocal '${w.name}' found`, w.at);
      parent!.wanted.push(w);
    }
  }

  private statement(): Stmt[] {
    const start = this.token;
    if (start.kind === "indent") syntaxError("unexpected indent", start);
    if (start.kind === "keyword")
      switch (start.text) {
        case "if":
          return [this.if()];
        case "while": {
          this.at++;
          const test = this.named();
          const body = this.loopBody("'while' statement", start);
          return [this.node(start, { type: "While", test, body, otherwise: this.else() })];
        }
        case "for": {
          this.at++;
          const target = this.loopTarget();
          this.expect("in");
          const iterable = this.expressions();
          const body = this.loopBody("'for' statement", start);
          return [this.node(start, { type: "For", target, iterable, body, otherwise: this.else() })];
        }
        case "def":
          return [this.function([])];
        case "class":
          return [this.class([])];
        case "try":
          return [this.try()];
      }
    if (this.is("@")) return [this.decorated()];
    if (start.kind === "name" && start.text === "match" && this.startsMatch()) return [this.match()];
    return this.simpleLine();
  }

  private simpleLine(): Stmt[] {
    const out: Stmt[] = [];
    do {
      if (this.token.kind === "newline") break;
      out.push(this.simple());
    } while (this.take(";"));
    if (this.token.kind !== "newline") {
      const last = out.at(-1);
      if (last?.type === "Expression" && last.value.type === "Name" && last.value.name === "print")
        syntaxError("Missing parentheses in call to 'print'. Did you mean print(...)?", last);
      this.invalid();
    }
    this.at++;
    return out;
  }

  private block(what: string, from: Token): Stmt[] {
    if (this.is("=")) this.invalid();
    if (!this.take(":")) syntaxError("expected ':'", this.token);
    if (this.token.kind !== "newline") return this.simpleLine();
    const next = this.tokens[++this.at];
    if (next.kind !== "indent")
      syntaxError(`expected an indented block after ${what} on line ${from.loc.start.line}`, next);
    this.at++;
    const body: Stmt[] = [];
    while (!this.dedented()) body.push(...this.statement());
    return body;
  }

  /** Whether the block ends here; moves past its end. */
  private dedented(): boolean {
    if (this.token.kind === "end") return true;
    if (this.token.kind !== "dedent") return false;
    this.at++;
    return true;
  }

  private loopBody(what: string, from: Token): Stmt[] {
    this.context.loops++;
    const body = this.block(what, from);
    this.context.loops--;
    return body;
  }

  private else(): Stmt[] {
    const start = this.token;
    return this.take("else") ? this.block("'else' statement", start) : [];
  }

  private if(): Stmt {
    const start = this.tokens[this.at++];
    const test = this.named();
    const body = this.block(`'${start.text}' statement`, start);
    const otherwise = this.is("elif") ? [this.if()] : this.else();
    return this.node(start, { type: "If", test, body, otherwise });
  }

  private try(): Stmt {
    const start = this.tokens[this.at++];
    const body = this.block("'try' statement", start);
    const handlers: Handler[] = [];
    while (this.is("except")) {
      const from = this.tokens[this.at++];
      if (this.is("*")) unsupported("except*", from);
      if (handlers.length && !handlers.at(-1)!.error) syntaxError("default 'except:' must be last", from);
      const error = this.is(":") ? undefined : this.expression();
      if (this.is(",")) unsupported("except without parentheses", this.token);
      const name = this.take("as") ? this.name() : undefined;
      if (name) this.bind(name);
      handlers.push(this.node(from, { error, name, body: this.block("'except' statement", from) }));
    }
    const otherwise = handlers.length ? this.else() : [];
    const from = this.token;
    const last = this.take("finally") ? this.block("'finally' statement", from) : [];
    if (!handlers.length && !last.length) syntaxError("expected 'except' or 'finally' block", this.token);
    return this.node(start, { type: "Try", body, handlers, otherwise, last });
  }

  private decorated(): Stmt {
    const decorators: Expr[] = [];
    while (this.take("@")) {
      decorators.push(this.named());
      if (this.token.kind !== "newline") this.invalid();
      this.at++;
    }
    if (this.is("def")) return this.function(decorators);
    if (this.is("class")) return this.class(decorators);
    return this.invalid();
  }

  private function(decorators: Expr[]): Stmt {
    const start = this.tokens[this.at++];
    const name = this.name();
    this.bind(name);
    this.typeParameters();
    if (!this.is("(")) syntaxError("expected '('", this.token);
    const open = this.at++;
    const head = this.node(start, {});
    const { parameters, names, body } = this.scoped("function", () => {
      const parameters = this.parameters(")", true);
      this.expect(")");
      if (this.take("->")) this.expression();
      return { parameters, body: this.block("function definition", start) };
    });
    const end = this.tokens[open].end;
    return { ...head, end, type: "Function", decorators, fn: { name, parameters, body, names } };
  }

  /** Parses with a context of its own and reports the names found in it. */
  private scoped<T extends { parameters: Parameter[] }>(kind: "function", parse: () => T): T & { names: Names } {
    const outer = this.context;
    this.context = newContext(kind, outer);
    try {
      const result = parse();
      this.finish();
      const { locals, globals, nonlocals } = this.context;
      return { ...result, names: { locals, globals, nonlocals } };
    } finally {
      this.context = outer;
    }
  }

  private parameters(close: string, annotated: boolean): Parameter[] {
    const out: Parameter[] = [];
    let kind: Parameter["kind"] = "normal";
    while (!this.is(close)) {
      const at = this.token;
      if (out.at(-1)?.kind === "keywords") syntaxError("parameters cannot follow var-keyword parameter", at);
      if (this.take("/")) {
        if (kind !== "normal" || !out.length) this.invalid();
        for (const p of out) p.kind = "positional";
      } else if (this.is("*") && this.tokens[this.at + 1].text === ",") {
        if (kind === "keyword") syntaxError("* may appear only once", at);
        this.at++;
        kind = "keyword";
        if ([close, "**"].includes(this.tokens[this.at + 1].text)) syntaxError("named parameters must follow bare *", at);
      } else {
        const spread = this.take("*") ? "rest" : this.take("**") ? "keywords" : undefined;
        if (spread === "rest" && kind === "keyword") syntaxError("* may appear only once", at);
        if (spread && this.is(close)) syntaxError("named parameters must follow bare *", at);
        const name = this.name();
        if (out.some((p) => p.name === name)) syntaxError(`duplicate parameter '${name}' in function definition`, at);
        this.bind(name);
        if (annotated && this.take(":")) {
          this.take("*");
          this.expression();
        }
        const fallback = !spread && this.take("=") ? this.outside(() => this.expression()) : undefined;
        if (!fallback && !spread && kind === "normal" && out.some((p) => p.default))
          syntaxError("parameter without a default follows parameter with a default", at);
        out.push({ name, kind: spread ?? kind, ...(fallback && { default: fallback }) });
        if (spread === "rest") kind = "keyword";
      }
      if (!this.take(",")) break;
    }
    return out;
  }

  /** Default values belong to the code around the function. */
  private outside<T>(parse: () => T): T {
    const inner = this.context;
    this.context = inner.parent!;
    try {
      return parse();
    } finally {
      this.context = inner;
    }
  }

  private typeParameters(): void {
    if (!this.take("[")) return;
    for (let depth = 1; depth > 0; this.at++) {
      if (this.is("[")) depth++;
      if (this.is("]")) depth--;
    }
  }

  private class(decorators: Expr[]): Stmt {
    const start = this.tokens[this.at++];
    const name = this.name();
    this.bind(name);
    this.typeParameters();
    const bases: Expr[] = [];
    if (this.take("(")) {
      while (!this.is(")")) {
        if (this.tokens[this.at + 1].text === "=") unsupported("class keywords such as metaclass", this.token);
        bases.push(this.expression());
        if (!this.take(",")) break;
      }
      this.expect(")");
    }
    const head = this.node(start, {});
    const outer = this.context;
    const outerName = this.className;
    this.context = newContext("class", outer);
    this.className = name;
    const body = this.block("class definition", start);
    this.finish();
    this.context = outer;
    this.className = outerName;
    return { ...head, type: "Class", name, bases, body, decorators };
  }

  private simple(): Stmt {
    const start = this.token;
    if (start.kind !== "keyword") return this.expressionStatement();
    const plain = (fields: { type: "Break" | "Continue" | "Pass" }): Stmt => {
      this.at++;
      return this.node(start, fields);
    };
    switch (start.text) {
      case "pass":
        return plain({ type: "Pass" });
      case "break":
        if (!this.context.loops) syntaxError("'break' outside loop", start);
        return plain({ type: "Break" });
      case "continue":
        if (!this.context.loops) syntaxError("'continue' not properly in loop", start);
        return plain({ type: "Continue" });
      case "return": {
        if (this.context.kind !== "function") syntaxError("'return' outside function", start);
        this.at++;
        const value = this.ends() ? undefined : this.expressions();
        return this.node(start, { type: "Return", value });
      }
      case "raise": {
        this.at++;
        const value = this.ends() ? undefined : this.expression();
        const cause = value && this.take("from") ? this.expression() : undefined;
        return this.node(start, { type: "Raise", value, cause });
      }
      case "assert": {
        this.at++;
        const test = this.named();
        const message = this.take(",") ? this.expression() : undefined;
        return this.node(start, { type: "Assert", test, message });
      }
      case "del": {
        this.at++;
        const value = this.expressions();
        const targets = value.type === "Tuple" ? value.items : [value];
        for (const t of targets) {
          if (t.type === "Name") this.bind(t.name);
          else if (t.type !== "Attribute" && t.type !== "Subscript") syntaxError(`cannot delete ${kindOf(t)}`, t);
        }
        return this.node(start, { type: "Delete", targets });
      }
      case "global":
      case "nonlocal":
        return this.declaration(start);
      case "import":
      case "from":
        return this.import();
      default:
        return this.expressionStatement();
    }
  }

  private ends(): boolean {
    return this.token.kind === "newline" || this.is(";");
  }

  private declaration(start: Token): Stmt {
    const { context } = this;
    this.at++;
    do {
      const at = this.token;
      const name = this.name();
      if (start.text === "nonlocal" && context.kind === "module")
        syntaxError("nonlocal declaration not allowed at module level", start);
      // At module level every name is global already.
      if (context.kind === "module") continue;
      if (context.locals.has(name) || context.seen.has(name))
        syntaxError(`name '${name}' is ${context.locals.has(name) ? "assigned to" : "used"} before ${start.text} declaration`, at);
      if (start.text === "global") context.globals.add(name);
      else {
        context.nonlocals.add(name);
        context.parent!.wanted.push({ name, at });
      }
    } while (this.take(","));
    return this.node(start, { type: "Pass" });
  }

  private import(): Stmt {
    const start = this.tokens[this.at++];
    const items: Stmt[] = [];
    const add = (module: string, name: string, fallback: string) => {
      const as = this.take("as") ? this.name() : fallback;
      this.bind(as);
      items.push(this.node(start, { type: "Import", module, name, as }));
    };
    const path = () => {
      if (this.is(".", "...")) unsupported("relative imports", this.token);
      let text = this.name();
      while (this.take(".")) text += `.${this.name()}`;
      return text;
    };
    if (start.text === "import")
      do {
        const module = path();
        if (module.includes(".")) unsupported(`import ${module}`, start);
        add(module, "", module);
      } while (this.take(","));
    else {
      const module = path();
      this.expect("import");
      if (this.is("*")) unsupported("import *", start);
      const open = this.take("(");
      do {
        if (open && this.is(")")) break;
        const name = this.name();
        add(module, name, name);
      } while (this.take(","));
      if (open) this.expect(")");
    }
    return this.node(start, { type: "Imports", items });
  }

  private expressionStatement(): Stmt {
    const start = this.token;
    if (start.text === "type" && this.tokens[this.at + 1].kind === "name") unsupported("type aliases", start);
    const first = this.expressions();
    if (first.type === "Walrus" && start.text !== "(") syntaxError("invalid syntax", first);
    if (this.take(":")) {
      if (first.type !== "Name" && first.type !== "Attribute" && first.type !== "Subscript")
        syntaxError("only single target (not tuple) can be annotated", first);
      this.expression();
      this.target(first);
      if (!this.take("=")) return this.node(start, { type: "Pass" });
      return this.node(start, { type: "Assign", targets: [first], value: this.expressions() });
    }
    const operator = this.token.kind === "op" ? this.token.text : "";
    if (/^(?!<=|>=|==|!=|:=).+=$/.test(operator)) {
      if (first.type !== "Name" && first.type !== "Attribute" && first.type !== "Subscript")
        syntaxError(`'${kindOf(first)}' is an illegal expression for augmented assignment`, first);
      this.target(first);
      this.at++;
      const value = this.expressions();
      return this.node(start, { type: "Augmented", target: first, operator: operator.slice(0, -1), value });
    }
    if (!this.is("=")) {
      if (first.type === "Starred") syntaxError("can't use starred expression here", first);
      return this.node(start, { type: "Expression", value: first });
    }
    const values = [first];
    while (this.take("=")) values.push(this.expressions());
    const value = values.pop()!;
    if (value.type === "Starred") syntaxError("can't use starred expression here", value);
    for (const target of values) {
      if (target.type === "Starred") syntaxError("starred assignment target must be in a list or tuple", target);
      this.target(target, true);
    }
    return this.node(start, { type: "Assign", targets: values, value });
  }

  // -------------------------------------------------------------- match

  /** `match` is only a keyword in front of a subject and a colon. */
  private startsMatch(): boolean {
    let end = this.at;
    while (this.tokens[end].kind !== "newline" && this.tokens[end].kind !== "end") end++;
    return end - this.at > 2 && this.tokens[end - 1].text === ":" && this.tokens[end + 1]?.kind === "indent";
  }

  private match(): Stmt {
    const start = this.tokens[this.at++];
    const subject = this.expressions();
    this.expect(":");
    this.at += 2;
    const cases: Extract<Stmt, { type: "Match" }>["cases"] = [];
    while (!this.dedented()) {
      const from = this.token;
      if (from.kind !== "name" || from.text !== "case") this.invalid();
      const before = cases.at(-1);
      if (before && !before.guard && before.pattern.type === "Capture" && !before.pattern.pattern)
        syntaxError(
          before.pattern.name
            ? `name capture '${before.pattern.name}' makes remaining patterns unreachable`
            : "wildcard makes remaining patterns unreachable",
          before.pattern,
        );
      this.at++;
      const pattern = this.patterns();
      const guard = this.take("if") ? this.named() : undefined;
      cases.push({ pattern, guard, body: this.block("'case' statement", from) });
    }
    return this.node(start, { type: "Match", subject, cases });
  }

  private patterns(close?: string): Pattern {
    const start = this.token;
    const items: Pattern[] = [];
    let comma = false;
    while (!this.is(close ?? ":", "if")) {
      items.push(this.pattern());
      if (!this.take(",")) break;
      comma = true;
    }
    if (items.length === 1 && !comma && items[0].type !== "Rest" && close !== "]") return items[0];
    return this.node(start, { type: "Sequence", items });
  }

  private pattern(): Pattern {
    const start = this.token;
    if (this.take("*")) {
      const name = this.name();
      if (name !== "_") this.bind(name);
      return this.node(start, { type: "Rest", ...(name !== "_" && { name }) });
    }
    const options = [this.closedPattern()];
    while (this.take("|")) options.push(this.closedPattern());
    const pattern: Pattern = options.length > 1 ? this.node(start, { type: "Either", options }) : options[0];
    if (!this.take("as")) return pattern;
    const name = this.name();
    this.bind(name);
    return this.node(start, { type: "Capture", name, pattern });
  }

  private closedPattern(): Pattern {
    const start = this.token;
    for (const [open, close] of [["(", ")"], ["[", "]"]])
      if (this.take(open)) {
        const inner = this.patterns(close);
        this.expect(close);
        return inner;
      }
    if (this.is("{")) unsupported("mapping patterns", start);
    if (start.kind === "name") {
      const value = this.primary();
      if (value.type === "Call") unsupported("class patterns", start);
      if (value.type === "Attribute") return this.node(start, { type: "Value", value });
      if (value.type !== "Name") this.invalid();
      if (start.text === "_") return this.node(start, { type: "Capture" });
      this.bind(start.text);
      return this.node(start, { type: "Capture", name: start.text });
    }
    if (start.kind !== "number" && start.kind !== "string" && !this.is("-", "None", "True", "False")) this.invalid();
    return this.node(start, { type: "Value", value: this.unary() });
  }

  // --------------------------------------------------------------- names

  private bind(name: string): void {
    const { context } = this;
    if (context.kind === "module" || context.globals.has(name) || context.nonlocals.has(name)) return;
    context.locals.add(name);
  }

  /** Checks that a value can be assigned to, and binds its names. */
  private target(e: Expr, plain = false): void {
    switch (e.type) {
      case "Name":
        return this.bind(e.name);
      case "Attribute":
      case "Subscript":
        return;
      case "Tuple":
      case "List":
        if (e.items.filter((i) => i.type === "Starred").length > 1)
          syntaxError("multiple starred expressions in assignment", e);
        for (const item of e.items) this.target(item.type === "Starred" ? item.value : item);
        return;
      default: {
        const kind = kindOf(e);
        const hint = plain && !["None", "True", "False"].includes(kind);
        syntaxError(`cannot assign to ${kind}${hint ? " here. Maybe you meant '==' instead of '='?" : ""}`, e);
      }
    }
  }

  private targetNames(e: Expr): string[] {
    if (e.type === "Name") return [e.name];
    if (e.type === "Tuple" || e.type === "List") return e.items.flatMap((i) => this.targetNames(i));
    return e.type === "Starred" ? this.targetNames(e.value) : [];
  }

  private loopTarget(bind = true): Expr {
    const start = this.token;
    const item = () => {
      const from = this.token;
      return this.take("*") ? this.node(from, { type: "Starred" as const, value: this.binary(0) }) : this.binary(0);
    };
    const items: Expr[] = [item()];
    let tuple = false;
    while (this.take(",")) {
      tuple = true;
      if (this.is("in")) break;
      items.push(item());
    }
    const target: Expr = tuple ? this.node(start, { type: "Tuple", items }) : items[0];
    if (bind) this.target(target);
    else if (!this.targetNames(target).length) syntaxError(`cannot assign to ${kindOf(target)}`, target);
    return target;
  }

  // --------------------------------------------------------- expressions

  /** One expression, or a tuple written without parentheses. */
  expressions(): Expr {
    const start = this.token;
    const first = this.starred();
    if (!this.is(",")) return first;
    const items = [first];
    while (this.take(",")) {
      if (this.ends() || this.token.kind === "end" || this.is("=", ")", ":", "]", "}")) break;
      items.push(this.starred());
    }
    return this.node(start, { type: "Tuple", items });
  }

  private starred(): Expr {
    const start = this.token;
    if (this.take("*")) return this.node(start, { type: "Starred", value: this.binary(0) });
    return this.named();
  }

  private named(): Expr {
    const start = this.token;
    const target = this.expression();
    if (!this.is(":=")) return target;
    if (target.type !== "Name") syntaxError(`cannot use assignment expressions with ${kindOf(target)}`, target);
    this.at++;
    this.target(target);
    return this.node(start, { type: "Walrus", target, value: this.expression() });
  }

  private expression(): Expr {
    const start = this.token;
    if (this.take("lambda")) {
      const { parameters, body, names } = this.scoped("function", () => {
        const parameters = this.parameters(":", false);
        this.expect(":");
        return { parameters, body: this.expression() };
      });
      return this.node(start, { type: "Lambda", fn: { name: "<lambda>", parameters, body, names } });
    }
    const then = this.or();
    if (!this.take("if")) return then;
    const test = this.or();
    if (!this.take("else")) syntaxError("expected 'else' after 'if' expression", then);
    return this.node(start, { type: "Conditional", test, then, otherwise: this.expression() });
  }

  private or(): Expr {
    const start = this.token;
    let left = this.and();
    while (this.take("or")) left = this.node(start, { type: "Logical", operator: "or", left, right: this.and() });
    return left;
  }

  private and(): Expr {
    const start = this.token;
    let left = this.not();
    while (this.take("and")) left = this.node(start, { type: "Logical", operator: "and", left, right: this.not() });
    return left;
  }

  private not(): Expr {
    const start = this.token;
    if (this.take("not")) return this.node(start, { type: "Unary", operator: "not", value: this.not() });
    const left = this.binary(0);
    const rest: { operator: string; right: Expr }[] = [];
    for (;;) {
      let operator = this.token.text;
      if (this.is("not") && this.tokens[this.at + 1].text === "in") operator = "not in";
      else if (this.is("is") && this.tokens[this.at + 1].text === "not") operator = "is not";
      if (!this.is(operator.split(" ")[0]) || !comparisons.has(operator)) break;
      this.at += operator.includes(" ") ? 2 : 1;
      rest.push({ operator, right: this.binary(0) });
    }
    return rest.length ? this.node(start, { type: "Compare", left, rest }) : left;
  }

  private binary(level: number): Expr {
    if (level === levels.length) return this.unary();
    const start = this.token;
    let left = this.binary(level + 1);
    while (this.is(...levels[level])) {
      const operator = this.tokens[this.at++].text;
      if (operator === "@") unsupported("the @ operator", start);
      left = this.node(start, { type: "Binary", operator, left, right: this.binary(level + 1) });
    }
    return left;
  }

  private unary(): Expr {
    const start = this.token;
    if (this.is("-", "+", "~")) {
      this.at++;
      return this.node(start, { type: "Unary", operator: start.text, value: this.unary() });
    }
    const left = this.primary();
    if (!this.take("**")) return left;
    return this.node(start, { type: "Binary", operator: "**", left, right: this.unary() });
  }

  private primary(): Expr {
    const start = this.token;
    let value = this.atom();
    for (;;)
      if (this.take(".")) value = this.node(start, { type: "Attribute", object: value, name: this.name() });
      else if (this.take("(")) value = this.node(start, { type: "Call", callee: value, args: this.arguments() });
      else if (this.take("[")) {
        const index = this.index();
        this.expect("]");
        value = this.node(start, { type: "Subscript", object: value, index });
      } else return value;
  }

  private index(): Expr {
    const start = this.token;
    const items = [this.slice()];
    if (!this.is(",")) return items[0];
    while (this.take(",") && !this.is("]")) items.push(this.slice());
    return this.node(start, { type: "Tuple", items });
  }

  private slice(): Expr {
    const start = this.token;
    const part = () => (this.is(":", "]", ",") ? undefined : this.expression());
    const from = this.is(":") ? undefined : this.starred();
    if (!this.take(":")) return from!;
    const to = part();
    const step = this.take(":") ? part() : undefined;
    return this.node(start, { type: "Slice", from, to, step });
  }

  private arguments(): Argument[] {
    const args: Argument[] = [];
    while (!this.is(")")) {
      const at = this.token;
      if (this.take("*")) {
        if (args.some((a) => a.spread === "**"))
          syntaxError("iterable argument unpacking follows keyword argument unpacking", at);
        args.push({ spread: "*", value: this.expression() });
      } else if (this.take("**")) args.push({ spread: "**", value: this.expression() });
      else if (at.kind === "name" && this.tokens[this.at + 1].text === "=" && this.tokens[this.at + 1].kind === "op") {
        this.at += 2;
        if (args.some((a) => a.name === at.text)) syntaxError(`keyword argument repeated: ${at.text}`, at);
        args.push({ name: at.text, value: this.expression() });
      } else {
        const value = this.named();
        if (this.is("for")) {
          const generator = this.comprehension(at, "generator", value);
          if (args.length || !this.is(")")) syntaxError("Generator expression must be parenthesized", at);
          args.push({ value: generator });
          break;
        }
        if (args.some((a) => a.spread === "**")) syntaxError("positional argument follows keyword argument unpacking", at);
        if (args.some((a) => a.name)) syntaxError("positional argument follows keyword argument", at);
        args.push({ value });
      }
      if (!this.take(",")) break;
    }
    this.expect(")");
    return args;
  }

  private comprehension(start: Token, kind: Comprehension["kind"], element: Expr, value?: Expr): Expr {
    if (this.is("async")) unsupported("async", this.token);
    if (element.type === "Starred") syntaxError("iterable unpacking cannot be used in comprehension", element);
    const clauses: Clause[] = [];
    while (this.take("for")) {
      const target = this.loopTarget(false);
      this.expect("in");
      const iterable = this.or();
      const tests: Expr[] = [];
      while (this.take("if")) tests.push(this.or());
      clauses.push({ target, iterable, tests });
    }
    return this.node(start, { type: "Comprehension", kind, element, value, clauses });
  }

  private atom(): Expr {
    const start = this.token;
    switch (start.kind) {
      case "name": {
        const name = this.name();
        this.context.seen.add(name);
        return this.node(start, { type: "Name", name });
      }
      case "number":
        this.at++;
        return this.node(start, { type: "Constant", value: start.value! });
      case "string":
        return this.string();
      case "keyword":
        if (start.text === "None" || start.text === "True" || start.text === "False") {
          this.at++;
          return this.node(start, { type: "Constant", value: start.text === "None" ? null : start.text === "True" });
        }
        return this.invalid();
      case "op":
        if (this.take("(")) return this.parenthesized(start);
        if (this.take("[")) {
          const { items, comprehension } = this.items(start, "]", "list");
          return comprehension ?? this.node(start, { type: "List", items });
        }
        if (this.take("{")) return this.braces(start);
        if (start.text === "...") unsupported("...", start);
    }
    return this.invalid();
  }

  /** `first` is an element that was already read. */
  private items(start: Token, close: string, kind: "list" | "set", first?: Expr): { items: Expr[]; comprehension?: Expr } {
    const items: Expr[] = [];
    while (first || !this.is(close)) {
      items.push(first ?? this.starred());
      first = undefined;
      if (items.length === 1 && this.is("for", "async")) {
        const made = this.comprehension(start, kind, items[0]);
        this.expect(close);
        return { items, comprehension: { ...made, end: this.tokens[this.at - 1].end } };
      }
      if (!this.take(",")) break;
    }
    this.expect(close);
    return { items };
  }

  private parenthesized(start: Token): Expr {
    if (this.take(")")) return this.node(start, { type: "Tuple", items: [] });
    const first = this.token;
    const value = this.expressions();
    if (this.is("for", "async")) {
      const made = this.comprehension(start, "generator", value);
      this.expect(")");
      return { ...made, end: this.tokens[this.at - 1].end };
    }
    if (value.type === "Starred") syntaxError("cannot use starred expression here", value);
    this.expect(")");
    // The tuple includes its parentheses; any other value does not.
    return value.type === "Tuple" && value.start === first.start
      ? { ...value, start: start.start, loc: start.loc, end: this.tokens[this.at - 1].end }
      : value;
  }

  private braces(start: Token): Expr {
    if (this.take("}")) return this.node(start, { type: "Dict", entries: [] });
    const entries: [Expr | null, Expr][] = [];
    // Never read an element twice to find out: nested braces would take exponential time.
    if (!this.is("**")) {
      const first = this.starred();
      if (!this.take(":")) {
        const { items, comprehension } = this.items(start, "}", "set", first);
        return comprehension ?? this.node(start, { type: "Set", items });
      }
      if (first.type === "Starred") syntaxError("cannot use a starred expression in a dictionary key", first);
      const value = this.expression();
      if (this.is("for", "async")) {
        const made = this.comprehension(start, "dict", first, value);
        this.expect("}");
        return { ...made, end: this.tokens[this.at - 1].end };
      }
      entries.push([first, value]);
      if (!this.take(",") && !this.is("}")) this.invalid();
    }
    while (!this.is("}")) {
      if (this.take("**")) entries.push([null, this.binary(0)]);
      else {
        const key = this.expression();
        if (!this.take(":")) syntaxError("':' expected after dictionary key", key);
        entries.push([key, this.expression()]);
      }
      if (!this.take(",")) break;
    }
    this.expect("}");
    return this.node(start, { type: "Dict", entries });
  }

  private string(): Expr {
    const start = this.token;
    const parts: (string | Field)[] = [];
    let formatted = false;
    while (this.token.kind === "string") {
      const token = this.tokens[this.at++];
      if (token.parts) formatted = true;
      parts.push(...(token.parts ? this.fields(token.parts) : [token.value as string]));
    }
    if (formatted) return this.node(start, { type: "Format", parts });
    return this.node(start, { type: "Constant", value: parts.join("") });
  }

  private fields(parts: FormatPart[]): (string | Field)[] {
    return parts.map((part) => {
      if (typeof part === "string") return part;
      const { tokens, at } = this;
      this.tokens = part.tokens;
      this.at = 0;
      const value = this.expressions();
      if (this.token.kind !== "end") syntaxError("invalid syntax. Perhaps you forgot a comma?", this.token);
      this.tokens = tokens;
      this.at = at;
      return { value, conversion: part.conversion, spec: this.fields(part.spec) };
    });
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

export function parseProgram(code: string, maxLength: number): Stmt[] {
  if (code.length > maxLength) limit("code", `The program is longer than ${maxLength} characters`);
  return guarded(() => new Parser(tokenize(code), newContext("module", null)).program());
}

/** Reads one expression, numbered as if it stood on `line`. */
export function parseExpression(code: string, line: number): Expr {
  return guarded(() => {
    const [only, ...rest] = new Parser(tokenize(code, line), newContext("module", null)).program();
    if (only?.type !== "Expression" || rest.length) return syntaxError("expected one expression", only);
    return only.value;
  });
}
