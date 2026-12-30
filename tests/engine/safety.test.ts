import { describe, expect, it } from "vitest";
import { run } from "../../src/engine";

describe("limits", () => {
  it.each([
    ["infinite loop", "while (true) {}", "operations"],
    ["infinite loop that prints", "for (;;) console.log(1);", "output"],
    ["recursion without a base case", "function f(n) { return f(n + 1); }\nf(0);", "depth"],
    ["recursion through a callback", "const f = () => [1].map(f);\nf();", "depth"],
    ["recursion through toString", "const o = { toString() { return `${o}`; } };\n`${o}`;", "depth"],
    ["growing string", "let s = 'x';\nwhile (true) s += s;", "text"],
    ["huge repeat", "'x'.repeat(1e9);", "text"],
    ["huge pad", "'x'.padStart(1e9);", "text"],
    ["huge replaceAll", "const s = 'a'.repeat(50000);\ns.replaceAll('a', s);", "text"],
    ["huge array", "new Array(1e9);", "items"],
    ["huge index", "const a = [];\na[4e9] = 1;", "items"],
    ["huge length", "const a = [];\na.length = 1e9;", "items"],
    ["huge Array.from", "Array.from({ length: 1e9 });", "items"],
    ["huge concat", "const a = Array(9000).fill(0);\n[].concat(a, a);", "items"],
    ["growing map", "const m = new Map();\nfor (let i = 0; ; i++) m.set(i, i);", "items"],
    ["shared structure as JSON", "let a = [1];\nfor (let i = 0; i < 60; i++) a = [a, a];\nJSON.stringify(a);", "text"],
    ["shared structure as text", "let a = [1];\nfor (let i = 0; i < 60; i++) a = [a, a];\nString(a);", "text"],
    ["long source", "1;".repeat(20_000), "code"],
    ["deeply nested source", `${"(".repeat(9_000)}1${")".repeat(9_000)}`, "code"],
  ])("%s", (_, code, limit) => {
    const started = Date.now();
    expect(run(code).error).toMatchObject({ kind: "limit", code: limit });
    expect(Date.now() - started).toBeLessThan(3_000);
  });

  it("cannot be swallowed by the program", () => {
    const trace = run("while (true) { try { while (true) {} } catch {} finally { continue; } }");
    expect(trace.error).toMatchObject({ kind: "limit" });
  });

  it("allows recursion as deep as the lessons need", () => {
    const trace = run("const d = (n) => (n === 0 ? 0 : 1 + d(n - 1));\nconsole.log(d(390));");
    expect(trace).toMatchObject({ output: ["390"] });
  });

  it("does not charge push, pop and lookups for the size of their data", () => {
    const code = `const a = [];
const m = new Map();
for (let i = 0; i < 9000; i++) { a.push(i); m.set(i, a); }
let sum = 0;
while (a.length) sum += m.has(a.length) ? a.pop() : a.pop();
console.log(sum);`;
    expect(run(code, { trace: false })).toMatchObject({ output: ["40495500"] });
  });

  it("still charges methods that walk through their data", () => {
    const code = "const a = Array(9000).fill(0);\nfor (let i = 0; i < 9000; i++) a.includes(1);";
    expect(run(code, { trace: false }).error).toMatchObject({ kind: "limit", code: "operations" });
  });

  it("keeps the output complete when the trace is cut short", () => {
    const trace = run("let c = 0;\nfor (let i = 0; i < 9000; i++) c++;\nconsole.log(c);");
    expect(trace).toMatchObject({ truncated: true, output: ["9000"] });
    expect(trace.steps).toHaveLength(10_000);
  });
});

describe("nothing of the host is reachable", () => {
  it.each([
    "[].constructor.constructor('return 1')();",
    "(() => {}).constructor('return 1')();",
    "''.constructor;",
    "({}).constructor;",
    "({}).__proto__;",
    "({}).__proto__.x = 1;",
    "const o = {}; o['__proto__'] = { x: 1 };",
    "const o = { __proto__: { x: 1 } };",
    "Math.floor.constructor;",
    "Object.getPrototypeOf({});",
    "Object.defineProperty({}, 'a', {});",
    "Math.floor = 1;",
    "Object.assign(Math, { floor: 1 });",
    "Error.prepareStackTrace = 1;",
    "process.exit();",
    "typeof process;",
    "globalThis;",
    "eval('1');",
    "new Function('return 1');",
    "function f() { return arguments; }\nf();",
    "import fs from 'fs';",
    "import('fs');",
    "async function f() {}",
    "function* g() {}",
    "/a+/.test('a');",
    "enum E { A }",
    "setTimeout(() => {}, 0);",
  ])("%s", (code) => {
    expect(run(code).error).toMatchObject({ kind: "unsupported" });
  });

  it("leaves shared built-ins and prototypes untouched", () => {
    run("JSON.parse('{\"__proto__\": {\"polluted\": 1}}');");
    run("Object.assign({}, JSON.parse('{\"__proto__\": {\"polluted\": 1}}'));");
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(run("console.log(Math.floor(1.5), [].polluted);").output).toEqual(["1 undefined"]);
  });
});

describe("errors point at the code", () => {
  it.each([
    ["let a = 1;\nlet a = 2;", { kind: "syntax", line: 2 }],
    ["const a = 1;\na = 2;", { kind: "runtime", code: "TypeError", line: 2 }],
    ["let x;\nx.y;", { kind: "runtime", detail: "Cannot read properties of undefined (reading 'y')", line: 2 }],
    ["\nthrow 'plain';", { kind: "runtime", code: "Uncaught", message: "Uncaught plain", line: 2 }],
    ["let a;\nconst r = /x/;", { kind: "unsupported", detail: "regular expressions", line: 2 }],
  ])("%s", (code, error) => {
    expect(run(code).error).toMatchObject(error);
  });
});
