const header = `package main

import (
	"fmt"
	"math"
	"sort"
	"strconv"
	"strings"
)

var _, _, _, _ = math.Pi, sort.Ints, strconv.Itoa, strings.ToUpper

type P struct {
	X int
	A [2]int
	S []int
	Q *P
}

// Keeps the compiler from working out values ahead of time.
func v[T any](x T) T { return x }

func try(f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("panic:", r)
		}
	}()
	f()
}
`;

/** Writes a program that only depends on the seed, so a failure can be reproduced from the test name. */
export function randomProgram(seed: number): string {
  let state = (seed + 1) * 7919;
  const next = (n: number) => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff;
    return (state >> 8) % n;
  };
  const pick = (...options: (string | (() => string))[]) => {
    const option = options[next(options.length)];
    return typeof option === "string" ? option : option();
  };
  const times = (n: number, item: (i: number) => string) => Array.from({ length: n }, (_, i) => item(i));

  // --------------------------------------------------------- expressions

  const wholes = ["int", "int8", "uint8", "int32", "uint32", "int64", "uint64", "int16"];
  const whole = (type: string, depth = 0): string => {
    const literal = () => {
      const [low, high] = type.startsWith("u") ? [0, 200] : [-100, 100];
      return `v(${type}(${low + next(high - low)}))`;
    };
    if (depth > 2) return literal();
    const inner = () => whole(type, depth + 1);
    return pick(
      literal,
      () => `(${inner()} ${pick("+", "-", "*", "/", "%", "&", "|", "^", "&^")} ${inner()})`,
      () => `(${inner()} ${pick("<<", ">>")} v(${pick("uint", "int", "uint8")}(${next(70)})))`,
      () => `${type}(${whole(wholes[next(wholes.length)], depth + 1)})`,
      () => `(${pick("-", "^", "+")}${inner()})`,
      () => `${pick("min", "max")}(${inner()}, ${inner()})`,
    );
  };
  const float = (depth = 0): string => {
    const literal = () =>
      `v(${pick("0.0", "2.5", "-7.25", "0.1", "1e16", "1e-5", "1e300", "3.0", () => String((next(1e6) + 0.5) / (1 + next(999))), () => `-${next(1e6) / 1e4}`)})`;
    if (depth > 2) return literal();
    const inner = () => float(depth + 1);
    return pick(
      literal,
      literal,
      () => `(${inner()} ${pick("+", "-", "*", "/")} ${inner()})`,
      () => `math.${pick("Sqrt", "Floor", "Ceil", "Abs", "Trunc", "Round", "Log", "Log2", "Log10", "RoundToEven")}(${inner()})`,
      () => `math.${pick("Pow", "Mod", "Hypot", "Max", "Min")}(${inner()}, ${pick(inner, "v(2.0)", "v(0.5)", "v(-3.0)")})`,
      () => `float64(${whole("int")})`,
      () => `float64(float32(${inner()}))`,
    );
  };
  const text = (depth = 0): string => {
    const literal = () => `v(${pick('""', '"a"', '"Hello, World"', '" pad "', '"a,b,,c"', '"it\'s"', '"é世x"', '"tab\\tnew\\n"', '"banana"', '"\\xff\\x00z"')})`;
    if (depth > 2) return literal();
    const inner = () => text(depth + 1);
    const at = () => `v(${next(8) - 1})`;
    return pick(
      literal,
      () => `(${inner()} + ${inner()})`,
      () => `${inner()}[${pick("", at)}:${pick("", at)}]`,
      () => `strings.${pick("ToUpper", "ToLower", "TrimSpace")}(${inner()})`,
      () => `strings.${pick("Trim", "TrimLeft", "TrimRight", "TrimPrefix", "TrimSuffix")}(${inner()}, ${inner()})`,
      () => `strings.Replace(${inner()}, ${inner()}, ${inner()}, ${next(5) - 1})`,
      () => `strings.Join(strings.Split(${inner()}, ${inner()}), "|")`,
      () => `string([]${pick("rune", "byte")}(${inner()}))`,
      () => `string(rune(${whole("int32")}))`,
      () => `strconv.Quote(${inner()})`,
      () => `strconv.Itoa(${whole("int")})`,
      () => `fmt.Sprintf("${format()}", ${any()})`,
    );
  };
  const flag = (): string =>
    pick(
      () => `(${whole("int")} ${pick("<", "<=", "==", "!=", ">", ">=")} ${whole("int")})`,
      () => `(${float()} ${pick("<", ">", "==")} ${float()})`,
      () => `(${text()} ${pick("<", "==", ">=")} ${text()})`,
      () => `strings.${pick("Contains", "HasPrefix", "HasSuffix")}(${text()}, ${text()})`,
    );
  const any = (): string =>
    pick(
      () => whole(wholes[next(wholes.length)]),
      float,
      text,
      flag,
      () => `[]int{${times(next(4), () => whole("int")).join(", ")}}`,
      () => `[]string{${times(next(3), () => text(2)).join(", ")}}`,
      () => `map[string]int{"b": ${whole("int")}, "a": 1}`,
      () => `P{X: ${whole("int")}}`,
      () => `[]any{${times(next(3), () => pick(() => whole("int8"), float, () => text(2), "nil")).join(", ")}}`,
      () => `[]byte(${text(2)})`,
      () => `strings.Fields(${text()})`,
      () => `strings.${pick("Index", "LastIndex", "Count")}(${text()}, ${text()})`,
      "nil",
      "error(nil)",
    );
  const format = (): string =>
    `${pick("", "<")}%${pick("", "", "+", "-", "0", " ", "#")}${pick("", "", "8", "3", "12")}${pick("", "", ".2", ".0", ".5")}${pick("v", "v", "d", "s", "q", "x", "X", "t", "f", "g", "e", "c", "b", "o", "T", "U")}>`
      // Floats with these are not supported.
      .replace(/%([^a-zA-Z]*)[bxX]>/, (all) => (next(2) ? all : "%v>"))
      .replace("#", () => (next(6) ? "" : "#"));

  const expressions = () => times(12, () => `\ttry(func() { fmt.Println(${pick(any, any, () => `fmt.Sprintf("${format()}|", ${any()})`)}) })`);

  // ------------------------------------------------- slices and structs

  const name = () => `s${next(4)}`;
  const small = () => String(next(7));
  const sliceStep = (): string =>
    pick(
      () => `${name()} = append(${name()}, ${times(1 + next(3), () => small()).join(", ")})`,
      () => `${name()} = append(${name()}, ${name()}...)`,
      () => {
        const own = name();
        return `${own} = append(${own}, ${small()})`;
      },
      () => `${name()} = ${name()}[${pick("", small)}:${pick("", small)}]`,
      () => `${name()} = ${name()}[:${small()}:${small()}]`,
      () => `${name()} = ${name()}`,
      () => `${name()}[${small()}] = ${next(100)}`,
      () => `fmt.Println(copy(${name()}, ${name()}))`,
      () => `${name()} = make([]int, ${small()}, ${7 + next(4)})`,
      () => `for i, x := range ${name()} { if i < len(${name()}) { ${name()}[0] += x } }`,
      () => `sort.Ints(${name()})`,
      () => `clear(${name()})`,
      () => `fmt.Println(cap(${name()}))`,
      () => `fmt.Println(s0, s1, s2, s3)`,
    );
  const slices = () => [
    "\tvar s0 []int",
    `\ts1 := []int{${times(next(6), small).join(", ")}}`,
    `\ts2 := make([]int, ${next(4)}, ${4 + next(4)})`,
    "\ts3 := []int{}",
    ...times(22, () => `\ttry(func() { ${sliceStep()} })`),
    "\tfmt.Println(s0, s1, s2, s3)",
  ];

  const struct = () => pick("a", "b", "arr[0]", "arr[1]", "(*p)", "(*q)", "list[0]", "list[1]", 'm["k"]');
  const place = () => pick("a", "b", "arr[0]", "arr[1]", "(*p)", "(*q)", "list[0]", "list[1]");
  const structStep = (): string =>
    pick(
      () => `${place()} = ${struct()}`,
      () => `${pick("p", "q")} = &${pick("a", "b", "arr[0]", "arr[1]", "list[0]", "list[1]")}`,
      () => `${place()}.X = ${next(50)}`,
      () => `${place()}.X += ${struct()}.X`,
      () => `${place()}.A[${next(2)}]++`,
      () => `${place()}.A = ${struct()}.A`,
      () => `${place()}.S = append(${struct()}.S[:0:0], ${small()}, ${small()})`,
      () => `if s := ${struct()}.S; len(s) > 0 { s[0] = ${next(50)} }`,
      () => `m["k"] = ${struct()}`,
      () => `${place()}, ${place()} = ${struct()}, ${struct()}`,
      () => `arr = [2]P{${struct()}, ${struct()}}`,
      () => `list = append(list[:1:1], ${struct()})`,
      () => `other := arr; other[0].X = -1; arr[1] = other[0]`,
      () => `for i, x := range ${pick("arr", "list")} { x.X++; ${pick("arr", "list")}[1-i].X = x.X }`,
      () => `x := &${place()}.A[${next(2)}]; *x += 5; fmt.Println(*x)`,
      () => `func(x P, y *P) { x.X, y.X = 1, 2 }(${struct()}, ${pick("p", "q")})`,
      () => `fmt.Println(p == q, p == &a, a.A == b.A)`,
      () => `box := any(${struct()}.A); ${place()}.A[0] = 77; fmt.Println(box)`,
    );
  const show = "\tfmt.Println(a.X, a.A, a.S, b.X, b.A, b.S, arr[0].X, arr[0].A, arr[1].X, arr[1].A, p.X, q.A, list[0].X, list[1].A, m[\"k\"].X, m[\"k\"].A)";
  const structs = () => [
    "\ta, b := P{X: 1, S: []int{1}}, P{X: 2, A: [2]int{3, 4}}",
    "\tarr := [2]P{a, b}",
    "\tp, q := &a, &arr[1]",
    "\tlist := []P{b, a}",
    '\tm := map[string]P{"k": b}',
    ...times(16, (i) => `\ttry(func() { ${structStep()} })${i % 4 === 3 ? `\n${show}` : ""}`),
  ];

  const body = [expressions, slices, structs][seed % 3]();
  return `${header}\nfunc main() {\n${body.join("\n")}\n}\n`;
}
