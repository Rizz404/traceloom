import { describe, expect, it } from "vitest";
import { run } from "@/engine";

const go = (code: string, trace = true) => run(code, { language: "go", trace });
/** Packages may be used without an import when the package clause is missing. */
const main = (body: string, before = "") => `${before}\nfunc main() {\n${body}\n}`;

describe("limits", () => {
  it.each([
    ["infinite loop", main("for {}"), "operations"],
    ["infinite loop over an iterator", main("f := func(yield func() bool) { for yield() {} }\nfor range f {}"), "operations"],
    ["infinite loop that prints", main("for { fmt.Println(1) }"), "output"],
    ["infinite open line", main('for { fmt.Print("ab") }'), "output"],
    ["infinite loop that prints nothing", main('for { fmt.Print("") }'), "operations"],
    ["huge range", main("for range 1 << 62 {}"), "operations"],
    ["recursion without a base case", main("f(0)", "func f(n int) int { return f(n + 1) }"), "depth"],
    ["recursion through a closure", main("var f func()\nf = func() { f() }\nf()"), "depth"],
    ["recursion through a method", main("T{}.M()", "type T struct{}\nfunc (t T) M() { t.M() }"), "depth"],
    ["recursion through String", main("fmt.Println(T{})", "type T struct{}\nfunc (t T) String() string { return fmt.Sprint(t) }"), "depth"],
    ["recursion through Less", main("sort.Slice(xs, less)", "var xs = []int{2, 1}\nfunc less(i, j int) bool { sort.Slice(xs, less); return true }"), "depth"],
    ["recursion through defer", main("f()", "func f() { defer f() }"), "depth"],
    ["recursion through recover", main("f()", "func f() { defer func() { recover(); f() }(); panic(1) }"), "depth"],
    ["growing slice", main("xs := []int{1}\nfor { xs = append(xs, xs...) }"), "items"],
    ["huge make", main("n := 1 << 40\nfmt.Println(len(make([]int, n)))"), "items"],
    ["huge array", main("var a [1 << 40]int\nfmt.Println(len(a), a[0])"), "items"],
    ["huge nested array", main("var a [9000][9000]int\nfmt.Println(a[0][0])"), "operations"],
    ["huge index in a literal", main("a := []int{1 << 40: 1}\nfmt.Println(a[0])"), "items"],
    ["memory behind a slice", main("a := make([]int, 0, 1<<40)\nfmt.Println(len(a[:1<<39]))"), "items"],
    ["growing map", main("m := map[int]int{}\nfor i := 0; ; i++ { m[i] = i }"), "items"],
    ["map that grows in its own loop", main("m := map[int]int{0: 0, 1: 1}\nfor { for k := range m { m[len(m)] = k } }"), "items"],
    ["growing string", main('s := "x"\nfor { s += s }'), "text"],
    ["huge repeat", main('fmt.Println(len(strings.Repeat("ab", 1<<40)))'), "text"],
    ["huge replace", main('s := strings.Repeat("a", 50000)\nfmt.Println(len(strings.ReplaceAll(s, "a", s)))'), "text"],
    ["huge join", main('fmt.Println(len(strings.Join(make([]string, 9000), strings.Repeat("a", 5000))))'), "text"],
    ["huge width", main('fmt.Println(fmt.Sprintf("%999999d", 1))'), "text"],
    ["huge precision", main('fmt.Println(fmt.Sprintf("%.999999f", 1.5))'), "text"],
    ["growing builder", main('var b strings.Builder\nfor { b.WriteString("0123456789") }'), "text"],
    ["shared structure as text", main("a := []any{1}\nfor range 60 { a = []any{a, a} }\nfmt.Sprint(a)\nfmt.Println(fmt.Sprint(a))".replace("fmt.Sprint(a)\n", "")), "text"],
    ["shared structure compared", main("type T [2]any\na, b := T{}, T{}\nfor range 60 { a, b = T{a, a}, T{b, b} }\nfmt.Println(a == b)"), "operations"],
    ["shared structure as key", main("type T [2]any\na := T{}\nfor range 60 { a = T{a, a} }\nfmt.Println(map[T]int{a: 1})"), "operations"],
    ["long source", main("_ = 1;".repeat(20_000)), "code"],
    ["deeply nested source", main(`x := ${"- ".repeat(9_000)}1\nfmt.Println(x)`), "code"],
    ["deeply nested parentheses", main(`x := ${"(".repeat(9_000)}1${")".repeat(9_000)}\nfmt.Println(x)`), "code"],
    ["deeply nested type", main(`var x ${"[]".repeat(9_000)}int\nfmt.Println(x)`), "code"],
    ["huge constant", main("fmt.Println(1e999999999)"), "code"],
    ["growing constant", main(`fmt.Println(1e4000${"*1e4000".repeat(30)} > 1)`), "code"],
  ])("%s", (_, code, limit) => {
    const started = Date.now();
    expect(go(code).error).toMatchObject({ kind: "limit", code: limit });
    expect(go(code, false).error).toMatchObject({ kind: "limit", code: limit });
    expect(Date.now() - started).toBeLessThan(6_000);
  });

  it.each([
    main("keep := [][]int{}\nfor { keep = append(keep, make([]int, 9000)) }"),
    main("xs := make([]int, 9000)\nfor { ys := append([]int(nil), xs...); ys[0]++ }"),
    main("xs := make([]int, 9000)\nfor { slices.Sort(xs) }"),
    main("xs := make([]int, 9000)\nfor i := 0; ; i++ { xs = append(xs[1:], i) }"),
    main("var a [5000]int\nfor { b := a; b[0]++ }"),
    main("m := map[int]int{}\nfor i := range 9000 { m[i] = i }\nfor { for range m { break } }"),
    main('s := strings.Repeat("ab", 40000)\nfor { strings.Split(s, "a") }'.replace("strings.Split(s", "_ = strings.Split(s")),
    main('s := strings.Repeat("é", 40000)\nfor { _ = []byte(s[1:]) }'),
    main("xs := make([]int, 5000)\nfor i := range xs { xs[i] = i * 7919 % 5000 }\nfor { sort.Slice(xs, func(i, j int) bool { return xs[i] < xs[j] }) }"),
    main('x := 1e300\nfor { _ = fmt.Sprintf("%.90000f", x) }'),
  ])("stops in time: %s", (code) => {
    const started = Date.now();
    expect(go(code).error).toMatchObject({ kind: "limit" });
    expect(Date.now() - started).toBeLessThan(4_000);
  });

  it.each(["f(", "(", "[]int{", "func() { ", "map[int]", "-", "&"])("reads many nested %s quickly", (open) => {
    const started = Date.now();
    go(main(`x := ${open.repeat(150)}`));
    go(main(`x := ${open.repeat(150)}1${{ "f(": ")", "(": ")", "[]int{": "}", "func() { ": "}" }[open]?.repeat(150) ?? ""}`));
    expect(Date.now() - started).toBeLessThan(1_000);
  });

  it("checks code with many calls quickly", () => {
    const calls = "max(".repeat(200) + "1" + ", 2)".repeat(200);
    const started = Date.now();
    expect(go(main(`x := 1\nfmt.Println(x + ${calls})`)).output).toEqual(["3"]);
    expect(Date.now() - started).toBeLessThan(1_000);
  });

  it("cannot be swallowed by the program", () => {
    expect(go(main("for { func() { defer func() { recover() }(); for {} }() }")).error).toMatchObject({ kind: "limit" });
    const recursion = main("f()", "func f() { defer func() { recover() }(); f() }");
    expect(go(recursion).error).toMatchObject({ kind: "limit", code: "depth" });
  });

  it("allows recursion as deep as the lessons need", () => {
    const code = main("fmt.Println(d(390))", "func d(n int) int { if n == 0 { return 0 }; return 1 + d(n-1) }");
    expect(go(code)).toMatchObject({ output: ["390"] });
  });

  it("does not charge append, pop and lookups for the size of their data", () => {
    const code = main(`stack := []int{}
	seen := map[int]bool{}
	for i := range 9000 {
		stack = append(stack, i)
		seen[i] = true
	}
	total := 0
	for len(stack) > 0 {
		if seen[len(stack)-1] {
			total += stack[len(stack)-1]
		}
		stack = stack[:len(stack)-1]
	}
	fmt.Println(total)`);
    expect(go(code, false)).toMatchObject({ output: ["40495500"] });
    expect(go(code)).toMatchObject({ output: ["40495500"], truncated: true });
  });

  it("still charges functions that walk through their data", () => {
    const code = main("xs := make([]int, 9000)\nfor range 9000 { slices.Contains(xs, 1) }".replace("slices.Contains", "_ = slices.Contains"));
    expect(go(code, false).error).toMatchObject({ kind: "limit", code: "operations" });
  });

  it("reports a panic with a faulty Error method", () => {
    const code = main("panic(E{})", "type E struct{ p *int }\nfunc (e E) Error() string { return fmt.Sprint(*e.p) }");
    expect(go(code).error).toMatchObject({ kind: "runtime", code: "panic", line: 4 });
  });
});

describe("what is not supported says so", () => {
  it.each([
    ["go f()", "goroutines"],
    ["ch := make(chan int)", "channels"],
    ["var ch chan int", "channels"],
    ["<-ch", "channels"],
    ["ch <- 1", "channels"],
    ["select {}", "select"],
    ["goto end", "goto"],
    ["x := 1i", "complex numbers"],
    ["var x complex128", "complex numbers"],
    ["x := complex(1, 2)", "complex numbers"],
    ["f := T.M\nf(T{})", "method expressions"],
    ["type A = struct { a int `json:\"a\"` }", "struct tags"],
    ['println("a")', "the built-in println"],
    ['fmt.Sscanf("1", "%d", nil)', "fmt.Sscanf"],
    ["fmt.Println(math.Gamma(1))", "math.Gamma"],
    ["fmt.Println(strings.NewReader(``))", "strings.NewReader"],
    ["fmt.Println(new(5))", "new with a value"],
    ['fmt.Printf("%x", 1.5)', "%x with a float"],
  ])("%s", (code, detail) => {
    const { error } = go(main(code, "type T struct{}\nfunc (T) M() {}\nfunc f() {}"));
    expect(error).toMatchObject({ kind: "unsupported" });
    expect(error?.detail).toContain(detail);
  });

  it.each(["os", "unsafe", "reflect", "sync", "time", "bufio", "math/rand", "net/http", "os/exec", "C", "../a", "__proto__", "constructor", "context"])(
    "import of %s",
    (path) => {
      expect(go(`package main\n\nimport "${path}"\n\nfunc main() {}`).error).toMatchObject({ kind: "unsupported", line: 3 });
    },
  );

  it("other packages and init", () => {
    expect(go("package shapes\n\nfunc main() {}").error).toMatchObject({ kind: "unsupported" });
    expect(go("func init() {}\nfunc main() {}").error).toMatchObject({ kind: "unsupported" });
  });
});

describe("nothing of the host is reachable", () => {
  const names = ["constructor", "prototype", "toString", "hasOwnProperty", "__proto__", "valueOf"];
  it.each(names)("%s is an ordinary name", (name) => {
    expect(go(main(`fmt.Println(${name})`)).error).toMatchObject({ message: `undefined: ${name}` });
    expect(go(main(`x := []int{}\nfmt.Println(x.${name})`)).error?.message).toContain(`x.${name} undefined`);
    expect(go(main(`fmt.Println(fmt.${name})`)).error).toMatchObject({ kind: "syntax" });
    expect(go(main(`fmt.Println(${name}.X)`)).error).toMatchObject({ message: `undefined: ${name}` });
    expect(go(main(`m := map[string]int{}\nm["${name}"]++\nfmt.Println(m)`)).output).toEqual([`map[${name}:1]`]);
    const struct = main(`t := T{${name}: 1}\nt.${name}++\nfmt.Printf("%+v\\n", t)`, `type T struct{ ${name} int }`);
    expect(go(struct).output).toEqual([`{${name}:2}`]);
    const type = main(`fmt.Println(${name}{1}.${name}Get())`, `type ${name} struct{ n int }\nfunc (t ${name}) ${name}Get() int { return t.n }`);
    expect(go(type).output).toEqual(["1"]);
  });

  it("leaves shared names and prototypes untouched", () => {
    go(main("len := 3\nfmt.Println(len)", "type string int\nfunc append() {}\nvar nil = 1"));
    go(main('m := map[string]map[string]int{"__proto__": {"polluted": 1}}\nm["constructor"] = nil\nfmt.Println(m)'));
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(go(main('xs := append([]string{}, "a")\nfmt.Println(len(xs), xs == nil)')).output).toEqual(["1 false"]);
  });
});

describe("errors point at the code", () => {
  it.each([
    [main("fmt.Println(x)"), { kind: "syntax", code: "compile", message: "undefined: x", line: 3 }],
    [main("x := 1"), { kind: "syntax", message: "declared and not used: x", line: 3 }],
    [main("x := (1"), { kind: "syntax", code: "syntax", line: 3 }],
    ['package main\n\nimport (\n\t"fmt"\n\t"sort"\n)\n\nfunc main() { fmt.Println() }', { message: '"sort" imported and not used', line: 5 }],
    ["package main\n\nfunc main() { fmt.Println() }", { message: "undefined: fmt", line: 3 }],
    ['package main\n\nimport "fmt"\nimport "fmt"\n\nfunc main() { fmt.Println() }', { line: 4 }],
    ["package main\n", { kind: "syntax", message: "function main is undeclared in the main package" }],
    ["", { kind: "syntax", message: "function main is undeclared in the main package" }],
    [main("xs := []int{1}\ni := 5\nfmt.Println(xs[i])"), { kind: "runtime", code: "panic", detail: "runtime error: index out of range [5] with length 1", line: 5 }],
    [main("var m map[string]int\n\nm[``] = 1"), { kind: "runtime", message: "panic: assignment to entry in nil map", line: 5 }],
    [main("fmt.Println(f(0))", "func f(n int) int { return 1 / n }"), { detail: "runtime error: integer divide by zero", line: 1 }],
    [main("var n *T\nfmt.Println(n.v)", "type T struct{ v int }"), { detail: "runtime error: invalid memory address or nil pointer dereference", line: 4 }],
    [main('panic("boom")'), { message: "panic: boom", line: 3 }],
    [main('panic(fmt.Errorf("e%d", 1))'), { message: "panic: e1", line: 3 }],
    [main('panic(S("q"))', "type S string"), { message: 'panic: main.S("q")', line: 3 }],
    [main("sort.Slice([]int{2, 1}, func(i, j int) bool {\nvar p *int\nreturn *p == 0 })"), { kind: "runtime", line: 5 }],
    [main("heap.Pop(&h)", "type H []int\nfunc (h H) Len() int { return len(h) }\nfunc (h H) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h H) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *H) Push(x any) {}\nfunc (h *H) Pop() any { return 1 }\nvar h H"), { detail: "runtime error: index out of range [0] with length 0", line: 4 }],
  ])("%s", (code, error) => {
    expect(go(code).error).toMatchObject(error);
  });

  it("refuses generic types that never end", () => {
    const code = main("f(1)", "type B[T any] struct{ v T }\nfunc f[T any](x T) { f(B[T]{x}) }");
    expect(go(code).error).toMatchObject({ kind: "syntax", message: "instantiation cycle" });
  });

  it("does not run a program with a mistake", () => {
    expect(go(main("fmt.Println(1)\nvar unused int")).output).toEqual([]);
  });
});

describe("tells when the output is up to chance", () => {
  const map = 'm := map[string]int{"a": 1, "b": 2, "c": 3}\n';
  it.each([
    [`${map}for k := range m { fmt.Println(k) }`, true],
    [`${map}for _, v := range m { fmt.Println(v); break }`, true],
    [`${map}keys := []string{}\nfor k := range m { keys = append(keys, k) }\nfmt.Println(keys)`, true],
    [`${map}first := ""\nfor k := range m { if first == "" { first = k } }\nfmt.Println(first)`, true],
    [`${map}fmt.Println(slices.Collect(maps.Keys(m)))`, true],
    [`${map}for k := range m { if k == "a" { m["d"] = 1; m["e"] = 1 } }\nfmt.Println(1)`, true],
    [`${map}for k := range m { if k == "b" { panic(k) }; if k == "c" { panic(k) } }`, true],
    ["x := 1\nfmt.Println(&x)", true],
    ["fmt.Println(func() {})", true],
    ["fmt.Println([]*int{new(int)})", true],
    ["var xs []int\nfor i := range 3 { xs = append(xs, i) }\nfmt.Println(cap(xs))", true],
    ["xs := []int{}\nxs = append(xs, 1)\na := append(xs, 2)\nb := append(xs, 3)\nfmt.Println(a, b)", true],
    ['fmt.Println(cap([]byte("abc")))', true],
    ["x := 1e300\nfmt.Println(int(x))", true],
    [`${map}fmt.Println(m, len(m))`, false],
    [`${map}sum := 0\nfor _, v := range m { sum += v }\nfmt.Println(sum)`, false],
    [`${map}keys := []string{}\nfor k := range m { keys = append(keys, k) }\nsort.Strings(keys)\nfmt.Println(keys)`, false],
    [`${map}for k := range m { delete(m, k) }\nfmt.Println(len(m))`, false],
    ['m := map[string]int{"a": 1}\nfor k := range m { fmt.Println(k) }', false],
    ["var xs []int\nfor i := range 3 { xs = append(xs, i) }\nys := append(xs[:1:1], 9)\nfmt.Println(xs, ys, len(xs))", false],
    ["xs := make([]int, 3)\nxs = append(xs, 1)\nfmt.Println(cap(xs), cap(xs[1:]))", false],
    ["a := []int{1, 2, 3}\nb := append(a, 4)\nb[0] = 9\nfmt.Println(a, b, cap(b))", false],
    ["var p *int\nfmt.Println(p, p == nil)", false],
  ])("%s", (body, expected) => {
    const trace = go(main(body));
    if (trace.error?.kind !== "runtime") expect(trace.error).toBeUndefined();
    expect(trace.unstable ?? false).toBe(expected);
    expect(go(main(body), false).unstable ?? false).toBe(expected);
  });
});
