import { describe, expect, it } from "vitest";
import { run } from "@/engine";

const java = (code: string, trace = true) => run(code, { language: "java", trace });
const main = (body: string, before = "") => `import java.util.*;\nimport java.util.stream.*;\n${before}\nvoid main() {\n${body}\n}`;

describe("limits", () => {
  it.each([
    ["infinite loop", main("while (true) {}"), "operations"],
    ["infinite for loop", main("for (;;) ;"), "operations"],
    ["infinite loop that prints", main("while (true) IO.println(1);"), "output"],
    ["infinite open line", main('while (true) IO.print("ab");'), "output"],
    ["infinite stream", main("IO.println(Stream.iterate(1, x -> x + 1).filter(x -> x < 0).findFirst());"), "operations"],
    ["infinite iterator", main("for (int x : new Endless()) {}", "class Endless implements Iterable<Integer> { public Iterator<Integer> iterator() { return new Iterator<>() { public boolean hasNext() { return true; } public Integer next() { return 1; } }; } }"), "operations"],
    ["recursion without a base case", main("f(0);", "int f(int n) { return f(n + 1); }"), "depth"],
    ["recursion through a lambda", main("Runnable[] r = new Runnable[1]; r[0] = () -> r[0].run(); r[0].run();"), "depth"],
    ["recursion through toString", main("IO.println(new A());", 'class A { public String toString() { return "a" + this; } }'), "depth"],
    ["recursion through equals", main("new A().equals(new A());", "class A { public boolean equals(Object o) { return o.equals(this); } }"), "depth"],
    ["recursion through hashCode", main("new HashSet<>(List.of(new A()));", "class A { public int hashCode() { return Objects.hash(this); } }"), "depth"],
    ["recursion through a comparator", main("new ArrayList<>(List.of(1, 2)).sort(this::order);", "int order(int a, int b) { new ArrayList<>(List.of(1, 2)).sort(this::order); return 0; }"), "depth"],
    ["recursion through a constructor", main("new A();", "class A { A next = new A(); }"), "depth"],
    ["deeply nested list", main("List<Object> a = new ArrayList<>(); for (int i = 0; i < 9000; i++) { List<Object> b = new ArrayList<>(); b.add(a); a = b; } IO.println(a);"), "depth"],
    ["growing string", main('String s = "x"; while (true) s += s;'), "text"],
    ["growing builder", main('StringBuilder s = new StringBuilder("x"); while (true) s.append(s);'), "text"],
    ["huge repeat", main('"a".repeat(1000000000);'), "text"],
    ["huge format width", main('String.format("%1000000000d", 1);'), "text"],
    ["huge precision", main('String.format("%.1000000000f", 1.5);'), "text"],
    ["huge replace", main('"a".repeat(50000).replace("a", "b".repeat(50000));'), "text"],
    ["huge regular replace", main('"a".repeat(50000).replaceAll("a", "b".repeat(50000));'), "text"],
    ["huge join", main('String.join("a".repeat(50000), Collections.nCopies(9000, "b"));'), "text"],
    ["huge array", main("int[] a = new int[1000000000];"), "items"],
    ["huge grid", main("int[][] a = new int[9999][9999];"), "operations"],
    ["huge copy", main("Arrays.copyOf(new int[1], 1000000000);"), "items"],
    ["huge range", main("IntStream.range(0, 1000000000).toArray();"), "items"],
    ["growing list", main("List<Integer> a = new ArrayList<>(List.of(1)); while (true) a.addAll(a);"), "items"],
    ["growing map", main("Map<Integer, Integer> m = new HashMap<>(); for (int i = 0; ; i++) m.put(i, i);"), "items"],
    ["colliding keys", main("Map<A, Integer> m = new HashMap<>(); for (int i = 0; ; i++) m.put(new A(), i);", "class A { public int hashCode() { return 1; } }"), "operations"],
    ["shared structure as text", main("List<Object> a = List.of(1); for (int i = 0; i < 60; i++) a = List.of(a, a); a.toString();"), "text"],
    ["shared structure as hash", main("List<Object> a = List.of(1); for (int i = 0; i < 60; i++) a = List.of(a, a); a.hashCode();"), "operations"],
    ["shared structure compared", main("List<Object> a = List.of(1), b = List.of(1); for (int i = 0; i < 60; i++) { a = List.of(a, a); b = List.of(b, b); } a.equals(b);"), "operations"],
    ["slow regular expression", main('"a".repeat(9999).split("a*a*a*b");'), "operations"],
    ["long source", `void main() {${"; ".repeat(20_000)}}`, "code"],
    ["deeply nested source", main(`int x = ${"-(".repeat(6_000)}1${")".repeat(6_000)};`), "code"],
    ["deeply nested blocks", main("{".repeat(9_000) + "}".repeat(9_000)), "code"],
  ])("%s", (_, code, limit) => {
    const started = Date.now();
    expect(java(code).error).toMatchObject({ kind: "limit", code: limit });
    expect(java(code, false).error).toMatchObject({ kind: "limit", code: limit });
    expect(Date.now() - started).toBeLessThan(6_000);
  });

  it.each([
    "long x = 1; while (true) x = x * 31 + 7;",
    "int[] a = new int[9000]; while (true) Arrays.sort(a);",
    "int[] a = new int[9000]; List<int[]> keep = new ArrayList<>(); while (true) keep.add(a.clone());",
    "List<int[][]> keep = new ArrayList<>(); while (true) keep.add(new int[90][90]);",
    "List<Integer> a = new ArrayList<>(Collections.nCopies(9000, 1)); while (true) a.add(0, a.remove(a.size() - 1));",
    'String s = "ab".repeat(40000); while (true) s.split("a");',
    'String s = "ab".repeat(40000); while (true) s.toCharArray();',
    'StringBuilder s = new StringBuilder("ab".repeat(40000)); while (true) s.insert(0, s.charAt(5)).deleteCharAt(9);',
    "Map<Integer, Integer> m = new TreeMap<>(); for (int i = 0; i < 9000; i++) m.put(i, i); while (true) new HashMap<>(m);",
    "TreeMap<Integer, Integer> m = new TreeMap<>(); for (int i = 0; i < 9000; i++) m.put(i, i); while (true) m.headMap(8000).size();",
    "ArrayDeque<Integer> d = new ArrayDeque<>(Collections.nCopies(9000, 1)); while (true) d.addLast(d.pollFirst());",
  ])("stops in time: %s", (body) => {
    const started = Date.now();
    expect(java(main(body)).error).toMatchObject({ kind: "limit" });
    expect(Date.now() - started).toBeLessThan(4_000);
  });

  it.each([
    ["(", "1", ")"],
    ["f(", "1", ")"],
    ["(int) (", "1", ")"],
    ["new A(", "1", ")"],
    ["a[", "1", "]"],
    ["f(x -> ", "1", ")"],
    ["true ? 1 : ", "1", ""],
    ["switch (1) { default -> ", "1", "; }"],
    ["new int[] {", "1", "}"],
    ["List<", "Integer", ">"],
  ])("reads many nested %s quickly", (open, inside, close) => {
    const started = Date.now();
    java(main(`var x = ${open.repeat(120)}${inside}${close.repeat(120)};`, "<T> T f(T x) { return x; } int f(int x) { return x; }"));
    expect(Date.now() - started).toBeLessThan(1_500);
  });

  it("cannot be swallowed by the program", () => {
    const loop = main("while (true) { try { while (true) {} } catch (Throwable t) {} finally { continue; } }");
    expect(java(loop).error).toMatchObject({ kind: "limit" });
    const recursion = main("f();", "void f() { try { f(); } catch (StackOverflowError e) {} }");
    expect(java(recursion).error).toMatchObject({ kind: "limit", code: "depth" });
  });

  it("allows recursion as deep as the lessons need", () => {
    const code = main("IO.println(d(390));", "int d(int n) {\n  if (n == 0) return 0;\n  return 1 + d(n - 1);\n}");
    expect(java(code)).toMatchObject({ output: ["390"] });
  });

  it("does not charge add, get and lookups for the size of their data", () => {
    const code = main(`List<Integer> a = new ArrayList<>();
Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < 9000; i++) {
  a.add(i);
  seen.put(i, a.get(i));
}
int total = 0;
while (!a.isEmpty()) if (seen.containsKey(a.size() - 1)) total += a.remove(a.size() - 1);
IO.println(total);`);
    expect(java(code, false)).toMatchObject({ output: ["40495500"] });
  });
});

describe("nothing of the host is reachable", () => {
  it.each([
    'Class.forName("java.lang.Runtime");',
    '"a".getClass().getMethods();',
    '"a".getClass().getClassLoader();',
    "Object.class.getName();",
    "Runtime.getRuntime();",
    "System.exit(0);",
    'System.getenv("PATH");',
    'System.getProperty("user.home");',
    "System.in.read();",
    'System.err.println("x");',
    "IO.readln();",
    "new Thread(() -> {}).start();",
    "Thread.sleep(1);",
    "new Scanner(System.in);",
    'new ProcessBuilder("ls");',
    'new java.io.File("a");',
    'java.nio.file.Files.readString(null);',
    "Object o = new Object(); o.wait();",
    "synchronized (this) {}",
    'try (var x = new Scanner("a")) {}',
    'List.of(1).parallelStream();',
    '"a".getBytes();',
    '"aaa".matches("(a+)+b");',
    "new StringBuffer();",
    "new EnumMap<>(null);",
  ])("%s", (body) => {
    expect(java(main(body)).error).toMatchObject({ kind: "unsupported", line: 5 });
  });

  it.each([
    "import java.io.*;",
    "import java.net.URL;",
    "import java.lang.reflect.Method;",
    "import java.util.concurrent.*;",
    "import java.math.BigInteger;",
    "import static java.lang.Math.max;",
    "package a;",
  ])("%s", (line) => {
    expect(java(`${line}\nvoid main() {}`).error).toMatchObject({ kind: "unsupported", line: 1 });
  });

  it.each(["class A extends ArrayList<Integer> {}", "class A extends HashMap<Integer, Integer> {}", "@interface A {}", "class A extends Thread {}", "native void f();"])("%s", (before) => {
    expect(java(main("", before)).error).toMatchObject({ kind: "unsupported", line: 3 });
  });

  it.each(["constructor", "prototype", "__proto__", "hasOwnProperty", "valueOf", "toString"])("%s is an ordinary name", (name) => {
    expect(java(main(`IO.println(${name});`)).error).toMatchObject({ kind: "syntax", message: `cannot find symbol: variable ${name}` });
    expect(java(main(`"a".${name}x();`)).error).toMatchObject({ kind: "syntax" });
    const code = main(
      `A a = new A(); a.${name} = 3; ${name} v = new ${name}(); v.f = 4; int ${name} = 5;
Map<String, Integer> m = new HashMap<>(); m.put("${name}", 6);
IO.println(a.${name} + v.f + ${name} + " " + m + " " + m.get("x${name}") + " " + v.g + " " + E.${name} + new ${name}[0].getClass().getName());`,
      `class A { int ${name}; }\nclass ${name}<${name}x> { int f; ${name}x g; }\nenum E { ${name} }`,
    );
    expect(java(code).error).toBeUndefined();
    expect(java(code).output).toEqual([`12 {${name}=6} null null ${name}${name}[]`]);
  });

  it("leaves shared built-ins and prototypes untouched", () => {
    java(main('IO.println(new Math().x);', "class Math { int x = 1; } class String { }"));
    java(main('Map<String, Object> m = new HashMap<>(); m.put("__proto__", Map.of("polluted", 1));'));
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(java(main("IO.println(Math.max(1, 2) + List.of(1).toString());")).output).toEqual(["2[1]"]);
  });
});

describe("errors point at the code", () => {
  it.each([
    ["int x = 1\nIO.println(x);", { kind: "syntax", message: "';' expected", line: 5 }],
    ['int x = "a";', { kind: "syntax", message: "incompatible types: String cannot be converted to int", line: 5 }],
    ["\nint x = 5.0;", { kind: "syntax", message: "incompatible types: possible lossy conversion from double to int", line: 6 }],
    ["int x;\nIO.println(x);", { kind: "syntax", message: "variable x might not have been initialized", line: 6 }],
    ["int[] a = {1};\n\na[1] = 2;", { kind: "runtime", code: "ArrayIndexOutOfBoundsException", message: "java.lang.ArrayIndexOutOfBoundsException: Index 1 out of bounds for length 1", detail: "Index 1 out of bounds for length 1", line: 7 }],
    ["IO.println(1);\nIO.println(1 / 0);", { kind: "runtime", code: "ArithmeticException", detail: "/ by zero", line: 6 }],
    ['throw new IllegalStateException("own");', { kind: "runtime", code: "IllegalStateException", message: "java.lang.IllegalStateException: own", line: 5 }],
    ["Lisst<Integer> x;", { kind: "syntax", message: "cannot find symbol: class Lisst", line: 5 }],
  ])("%s", (body, error) => {
    expect(java(main(body)).error).toMatchObject(error);
  });

  it("explains a missing import and a missing main", () => {
    const code = "class Main {\n  public static void main(String[] args) {\n    List<Integer> x;\n  }\n}";
    expect(java(code).error).toMatchObject({ line: 3, message: "cannot find symbol: class List (is `import java.util.List;` missing?)" });
    expect(java("int f() { return 1; }").error).toMatchObject({ message: "the program needs a main method: void main() { ... }" });
    expect(java("").error).toMatchObject({ kind: "syntax", line: 1 });
  });

  it("reports an exception that cannot show itself", () => {
    const code = main("throw new E();", "class E extends RuntimeException { public String getMessage() { return null + (1 / 0 + \"\"); } }");
    expect(java(code).error).toMatchObject({ kind: "runtime", code: "E" });
  });
});

it("tells when the output is up to chance", () => {
  const unstable = (body: string, before = "") => java(main(body, before)).unstable ?? false;
  expect(unstable("IO.println(new Object());")).toBe(true);
  expect(unstable("IO.println(new int[1]);")).toBe(true);
  expect(unstable("IO.println(new Object().hashCode());")).toBe(true);
  expect(unstable("IO.println(Set.of(1, 2));")).toBe(true);
  expect(unstable('for (String k : Map.of("a", 1, "b", 2).keySet()) IO.println(k);')).toBe(true);
  expect(unstable("IO.println(new HashSet<>(List.of(E.A, E.B)));", "enum E { A, B }")).toBe(true);
  expect(unstable("IO.println(Math.random());")).toBe(true);
  expect(unstable("IO.println(new Random().nextInt());")).toBe(true);
  expect(unstable("IO.println(System.nanoTime());")).toBe(true);
  expect(unstable("List<Integer> a = new ArrayList<>(List.of(1, 2)); Collections.shuffle(a);")).toBe(true);
  expect(unstable("IO.println(new HashSet<>(Set.of(1, 17)));")).toBe(true);
  expect(unstable('IO.println(new HashMap<>(Map.of("a", 1, "b", 2)) + "" + new TreeMap<>(Map.of(1, 2, 3, 4)));')).toBe(false);
  expect(unstable("Set<A> seen = new HashSet<>(); A a = new A(); seen.add(a); seen.add(new A()); IO.println(seen.contains(a) + \" \" + seen.size());", "class A {}")).toBe(false);
  expect(unstable("IO.println(new TreeMap<>(Map.of(E.A, 1, E.B, 2)) + \" \" + Set.of(1, 2).contains(2) + new Random(1).nextInt());", "enum E { A, B }")).toBe(false);
});
