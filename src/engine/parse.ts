import { parse } from "@babel/parser";
import type * as t from "@babel/types";
import { EngineError, isHostOverflow, limit, unsupported } from "./errors";

const allowed = new Set(
  `ArrayExpression ArrayPattern ArrowFunctionExpression AssignmentExpression AssignmentPattern
  BinaryExpression BlockStatement BooleanLiteral BreakStatement CallExpression CatchClause ClassBody
  ClassDeclaration ClassExpression ClassMethod ClassProperty ConditionalExpression ContinueStatement
  DoWhileStatement EmptyStatement ExpressionStatement ForInStatement ForOfStatement ForStatement
  FunctionDeclaration FunctionExpression Identifier IfStatement LabeledStatement LogicalExpression
  MemberExpression NewExpression NullLiteral NumericLiteral ObjectExpression ObjectMethod ObjectPattern
  ObjectProperty OptionalCallExpression OptionalMemberExpression Program RestElement ReturnStatement
  SequenceExpression SpreadElement StringLiteral Super SwitchCase SwitchStatement TemplateElement
  TemplateLiteral ThisExpression ThrowStatement TryStatement UnaryExpression UpdateExpression
  VariableDeclaration VariableDeclarator WhileStatement TSAsExpression TSDeclareFunction TSDeclareMethod
  TSInterfaceDeclaration TSNonNullExpression TSParameterProperty TSSatisfiesExpression
  TSTypeAliasDeclaration TSTypeAssertion`.split(/\s+/),
);

const featureNames: Record<string, string> = {
  AwaitExpression: "await",
  BigIntLiteral: "BigInt",
  ClassPrivateMethod: "private #names",
  ClassPrivateProperty: "private #names",
  ExportDefaultDeclaration: "export",
  ExportNamedDeclaration: "export",
  ImportDeclaration: "import",
  ImportExpression: "import",
  PrivateName: "private #names",
  RegExpLiteral: "regular expressions",
  StaticBlock: "static blocks",
  TaggedTemplateExpression: "tagged templates",
  TSEnumDeclaration: "enum",
  TSModuleDeclaration: "namespace",
  YieldExpression: "yield",
};

const skippedKeys = new Set([
  "typeAnnotation",
  "returnType",
  "typeParameters",
  "typeArguments",
  "superTypeParameters",
  "superTypeArguments",
  "implements",
  "directives",
  "loc",
  "extra",
  "leadingComments",
  "innerComments",
  "trailingComments",
]);

export const isTypeOnly = (node: t.Node): boolean =>
  node.type === "TSInterfaceDeclaration" ||
  node.type === "TSTypeAliasDeclaration" ||
  node.type === "TSDeclareFunction" ||
  node.type === "TSDeclareMethod" ||
  ("declare" in node && node.declare === true);

/** Child nodes that exist at run time; type annotations are skipped. */
export function children(node: t.Node): t.Node[] {
  const out: t.Node[] = [];
  for (const [key, child] of Object.entries(node)) {
    if (skippedKeys.has(key)) continue;
    for (const n of Array.isArray(child) ? child : [child])
      if (n && typeof n === "object" && typeof n.type === "string") out.push(n);
  }
  return out;
}

function validate(node: t.Node): void {
  if (!allowed.has(node.type)) unsupported(featureNames[node.type] ?? node.type, node);
  if (isTypeOnly(node)) return;
  if ("async" in node && node.async) unsupported("async", node);
  if ("generator" in node && node.generator) unsupported("generators", node);
  if (node.type === "ForOfStatement" && node.await) unsupported("for await", node);
  if (node.type === "ObjectMethod" && node.kind !== "method")
    unsupported("getters and setters in object literals", node);
  if ((node.type === "ClassMethod" || node.type === "ClassProperty") && node.computed)
    unsupported("computed class members", node);
  if (node.type === "VariableDeclaration" && !["let", "const", "var"].includes(node.kind))
    unsupported(node.kind, node);
  for (const child of children(node)) validate(child);
}

export function parseProgram(code: string, maxLength: number): t.Program {
  if (code.length > maxLength)
    limit("code", `The program is longer than ${maxLength} characters`);
  try {
    const { program } = parse(code, { sourceType: "module", plugins: ["typescript"] });
    validate(program);
    return program;
  } catch (e) {
    if (e instanceof EngineError) throw e;
    if (isHostOverflow(e)) limit("code", "The program is nested too deeply");
    const { message, loc } = e as Error & { loc?: { line: number; column: number } };
    const text = message.replace(/\s*\(\d+:\d+\)$/, "");
    throw new EngineError("syntax", "syntax", text, text, loc?.line, loc?.column);
  }
}
