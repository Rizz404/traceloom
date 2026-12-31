import { describe, expect, it } from "vitest";
import { run } from "@/engine";

const python = (code: string, trace = true) => run(code, { language: "python", trace });

describe("limits", () => {
  it.each([
    ["infinite loop", "while True:\n    pass", "operations"],
    ["infinite loop that prints", "while True:\n    print(1)", "output"],
    ["infinite open line", "while True:\n    print('ab', end='')", "output"],
    ["infinite loop that prints nothing", "while True:\n    print(end='')", "operations"],
    ["infinite iterator", "from itertools import count\nsum(count())", "operations"],
    ["infinite generator", "from itertools import cycle\nlist(x for x in cycle([1]) if x > 1)", "operations"],
    ["recursion without a base case", "def f(n):\n    return f(n + 1)\nf(0)", "depth"],
    ["recursion through a lambda", "f = lambda x: list(map(f, [x]))\nf(1)", "depth"],
    ["recursion through a sort key", "def f(x):\n    return sorted([x, x], key=f)\nf(1)", "depth"],
    ["recursion through a comprehension", "def f(x):\n    return [f(y) for y in [x]]\nf(1)", "depth"],
    ["recursion through __repr__", "class A:\n    def __repr__(self):\n        return repr(self)\nprint(A())", "depth"],
    ["recursion through __eq__", "class A:\n    def __eq__(self, o):\n        return self == o\nA() == 1", "depth"],
    ["recursion through a cache", "from functools import cache\n@cache\ndef f(n):\n    return f(n + 1)\nf(0)", "depth"],
    ["deeply nested list", "a = []\nfor i in range(9000):\n    a = [a]\nprint(a)", "depth"],
    ["huge power", "10**10**8", "integer"],
    ["huge power of a power", "9**9**9**9", "integer"],
    ["huge shift", "1 << 10**9", "integer"],
    ["huge shift by a huge number", "1 << 10**30", "integer"],
    ["growing int", "n = 3\nwhile True:\n    n *= n", "integer"],
    ["huge factorial", "import math\nmath.factorial(10**9)", "operations"],
    ["slow modular power", "pow(3**60000, 3**60000, 7**30000)", "operations"],
    ["growing string", "s = 'x'\nwhile True:\n    s += s", "text"],
    ["huge repeat", "'a' * 10**9", "text"],
    ["huge pad", "'a'.rjust(10**9)", "text"],
    ["huge format width", "f'{1:1000000000}'", "text"],
    ["huge precision", "f'{1.5:.1000000000f}'", "text"],
    ["huge percent format", "'%1000000000d' % 1", "text"],
    ["huge replace", "s = 'a' * 50000\ns.replace('a', s)", "text"],
    ["huge join", "('a' * 50000).join(['b'] * 9000)", "text"],
    ["huge list", "[0] * 10**9", "items"],
    ["huge list by a huge number", "[0] * 10**400", "items"],
    ["huge range list", "list(range(10**12))", "items"],
    ["huge slice assignment", "a = [1]\nwhile True:\n    a[:0] = a", "items"],
    ["growing dict", "d = {}\nfor i in range(10**9):\n    d[i] = i", "items"],
    ["growing set", "s = set()\nfor i in range(10**9):\n    s.add(i)", "items"],
    ["huge product", "from itertools import product\nlist(product(range(10), repeat=9))", "items"],
    ["shared structure as text", "a = [1]\nfor i in range(60):\n    a = [a, a]\nstr(a)", "text"],
    ["shared structure as key", "a = (1,)\nfor i in range(60):\n    a = (a, a)\n{a: 1}", "text"],
    ["shared structure compared", "a, b = [1], [1]\nfor i in range(60):\n    a, b = [a, a], [b, b]\na == b", "operations"],
    ["long source", "1;".repeat(20_000), "code"],
    ["deeply nested source", `${"-".repeat(15_000)}1`, "code"],
    ["deeply nested lambda", `${"lambda:".repeat(2_800)}1`, "code"],
  ])("%s", (_, code, limit) => {
    const started = Date.now();
    expect(python(code).error).toMatchObject({ kind: "limit", code: limit });
    expect(python(code, false).error).toMatchObject({ kind: "limit", code: limit });
    expect(Date.now() - started).toBeLessThan(6_000);
  });

  it.each([
    "x = 1\nfor i in range(10**9):\n    x = x * 7 // 3",
    "import math\nwhile True:\n    math.isqrt(10**20000)",
    "while True:\n    f'{1e300:.90000f}'",
    "while True:\n    str(10**4000)",
    "d = dict.fromkeys(range(9000))\nkeep = []\nwhile True:\n    keep.append(d.copy())",
    "s = set(range(9000))\nkeep = []\nwhile True:\n    keep.append(s | s)",
    "a = [0] * 9000\nkeep = []\nwhile True:\n    keep.append(a[:])",
    "a = [0] * 9000\nwhile True:\n    a.insert(0, a.pop())",
    "s = 'ab' * 40000\nwhile True:\n    s.split('a')",
    "s = 'é😀' * 20000\nwhile True:\n    s[5]",
  ])("stops in time: %s", (code) => {
    const started = Date.now();
    expect(python(code).error).toMatchObject({ kind: "limit" });
    expect(Date.now() - started).toBeLessThan(4_000);
  });

  it.each(["{1: ", "{", "[", "(", "f(", "[x for x in "])("parses many nested %s quickly", (open) => {
    const close = open.startsWith("{") ? "}" : open.startsWith("[") ? "]" : ")";
    const started = Date.now();
    python(`x = ${open.repeat(150)}1${close.repeat(150)}`);
    expect(Date.now() - started).toBeLessThan(1_000);
  });

  it("cannot be swallowed by the program", () => {
    const code = "while True:\n    try:\n        while True:\n            pass\n    except BaseException:\n        pass\n    finally:\n        continue";
    expect(python(code).error).toMatchObject({ kind: "limit" });
    const recursion = "def f():\n    try:\n        return f()\n    except RecursionError:\n        return 1\nf()";
    expect(python(recursion).error).toMatchObject({ kind: "limit", code: "depth" });
  });

  it("allows recursion as deep as the lessons need", () => {
    const trace = python("def d(n):\n    return 0 if n == 0 else 1 + d(n - 1)\nprint(d(390))");
    expect(trace).toMatchObject({ output: ["390"] });
  });

  it("does not charge append, pop and lookups for the size of their data", () => {
    const code = `a = []
seen = {}
for i in range(9000):
    a.append(i)
    seen[i] = a
total = 0
while a:
    if len(a) in seen or True:
        total += a.pop()
print(total)`;
    expect(python(code, false)).toMatchObject({ output: ["40495500"] });
  });

  it("still charges built-ins that walk through their data", () => {
    const code = "a = [0] * 9000\nfor i in range(9000):\n    1 in a";
    expect(python(code, false).error).toMatchObject({ kind: "limit", code: "operations" });
  });

  it("reports values that cannot be shown without throwing", () => {
    const nested = "a = []\nfor i in range(9000):\n    a = [a]\nraise KeyError(a)";
    expect(python(nested).error).toMatchObject({ kind: "runtime", code: "KeyError", line: 4 });
    const faulty = "class E(Exception):\n    def __str__(self):\n        return 1 / 0\nraise E('x')";
    expect(python(faulty).error).toMatchObject({ kind: "runtime", code: "E", message: "E" });
  });
});

describe("nothing of the host is reachable", () => {
  it.each([
    "().__class__.__bases__",
    "().__class__.__subclasses__()",
    "(lambda: 0).__globals__",
    "(lambda: 0).__code__",
    "print.__self__",
    "[].__proto__",
    "{}.__proto__",
    "'{0.__class__}'.format(1)",
    "'{0[0]}'.format([1])",
    "getattr([], 'append')",
    "setattr(print, 'x', 1)",
    "class A:\n    pass\nA().__proto__",
    "class A:\n    pass\nA().__dict__",
    "class A:\n    pass\nA().__class__ = int",
    "class A:\n    pass\nA.__proto__ = 1",
    "int.x = 1",
    "import math\nmath.floor = 1",
    "eval('1')",
    "exec('x = 1')",
    "compile('1', 'a', 'eval')",
    "open('a')",
    "input()",
    "globals()",
    "vars()",
    "__import__('os')",
    "import os",
    "import sys",
    "from os import path",
    "import math as m\nm.__dict__",
    "import a.b",
    "from . import a",
    "from math import *",
    "async def f():\n    pass",
    "def f():\n    yield 1",
    "with open('a') as f:\n    pass",
    "x = b'bytes'",
    "x = 1j",
    "(-8) ** 0.5",
    "class A(int):\n    pass",
    "class A:\n    pass\nclass B:\n    pass\nclass C(A, B):\n    pass",
    "class M(metaclass=type):\n    pass",
    "x = ...",
    "a @ b",
    "match 1:\n    case {'a': 1}:\n        pass",
  ])("%s", (code) => {
    expect(python(code).error).toMatchObject({ kind: "unsupported" });
  });

  it.each(["constructor", "prototype", "toString", "hasOwnProperty"])("%s is an ordinary name", (name) => {
    expect(python(`[].${name}`).error).toMatchObject({ code: "AttributeError" });
    expect(python(name).error).toMatchObject({ code: "NameError" });
    expect(python(`import math\nmath.${name}`).error).toMatchObject({ kind: "unsupported" });
    expect(python(`{}['${name}']`).error).toMatchObject({ code: "KeyError" });
    expect(python(`class A:\n    pass\na = A()\na.${name} = 1\nd = {'__proto__': a.${name}}\nprint(d)`).output).toEqual(["{'__proto__': 1}"]);
  });

  it("leaves shared built-ins and prototypes untouched", () => {
    python("print = 1\nlen = 2\nlist = 3");
    python("class A:\n    def __init__(self):\n        self.__proto__x = 1\nA()");
    python("d = {'__proto__': {'polluted': 1}}\nd['constructor'] = 1");
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(python("print(len([1]), list('a'))").output).toEqual(["1 ['a']"]);
  });
});

describe("errors point at the code", () => {
  it.each([
    ["x = 1\nif x\n    pass", { kind: "syntax", message: "expected ':'", line: 2 }],
    ["if 1:\nprint(1)", { kind: "syntax", message: "expected an indented block after 'if' statement on line 1", line: 2 }],
    ["x = 1\n  y = 2", { kind: "syntax", message: "unexpected indent", line: 2 }],
    ["if 1:\n    x = 1\n  y = 2", { kind: "syntax", message: "unindent does not match any outer indentation level", line: 3 }],
    ["if 1:\n\tx = 1\n        y = 2", { kind: "syntax", message: "inconsistent use of tabs and spaces in indentation", line: 3 }],
    ["x = (1,\ny = 2", { kind: "syntax", line: 1 }],
    ["x = 'abc", { kind: "syntax", message: "unterminated string literal (detected at line 1)", line: 1 }],
    ["\nprint 5", { kind: "syntax", message: "Missing parentheses in call to 'print'. Did you mean print(...)?", line: 2 }],
    ["return 1", { kind: "syntax", message: "'return' outside function", line: 1 }],
    ["break", { kind: "syntax", line: 1 }],
    ["def f():\n    nonlocal x", { kind: "syntax", message: "no binding for nonlocal 'x' found", line: 2 }],
    ["f(1) = 2", { kind: "syntax", line: 1 }],
    ["i = 0\ni++", { kind: "syntax", line: 2 }],
    ["x = 1\nx.y", { kind: "runtime", code: "AttributeError", detail: "'int' object has no attribute 'y'", line: 2 }],
    ["d = {}\n\nd['k']", { kind: "runtime", code: "KeyError", message: "KeyError: 'k'", line: 3 }],
    ["def f():\n    return 1 / 0\n\nf()", { kind: "runtime", code: "ZeroDivisionError", line: 2 }],
    ["class E(Exception):\n    pass\nraise E('own')", { kind: "runtime", code: "E", message: "E: own", line: 3 }],
    ["x = 1\nwith x:\n    pass", { kind: "unsupported", detail: "with", line: 2 }],
    ["x = f'{1 +}'", { kind: "syntax", line: 1 }],
  ])("%s", (code, error) => {
    expect(python(code).error).toMatchObject(error);
  });
});

it("tells when the output is up to chance", () => {
  const unstable = (code: string) => python(code).unstable ?? false;
  expect(unstable("print({'a', 'b'})")).toBe(true);
  expect(unstable("for ch in set('ab'):\n    print(ch)")).toBe(true);
  expect(unstable("print(object())")).toBe(true);
  expect(unstable("print(id([]))")).toBe(true);
  expect(unstable("print(hash('a'))")).toBe(true);
  expect(unstable("print(1000 is 1000)")).toBe(true);
  // Python 3.12 and 3.15 disagree about this one.
  expect(unstable("print({33, 1, 65})")).toBe(true);
  expect(unstable("print(sorted({'b', 'a'}), len({'a', 'b'}), 'a' in {'a', 'b'}, {'a'}, {3, 1, 2})")).toBe(false);
});
