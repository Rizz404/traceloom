import { expect, it } from "vitest";
import { visitsOf } from "@/engine/visits";

it("shows a shadowed name once for each box", () => {
  const visits = visitsOf("let x = 1;\n{\n  let x = 10;\n  x++;\n}\nconsole.log(x);");
  const inside = visits.find((v) => v.line === 4)!;
  expect(inside.variables.map((v) => [v.name, v.value, v.scope])).toEqual([
    ["x", "1", "global"],
    ["x", "11", "block"],
  ]);
  expect(visits.at(-1)).toMatchObject({ variables: [{ value: "1" }], output: ["1"] });
});

it("names the running calls and leaves out function declarations", () => {
  const visits = visitsOf("function twice(n) {\n  return n * 2;\n}\nconst r = twice(4);");
  const inside = visits.find((v) => v.line === 2)!;
  expect(inside.calls).toEqual(["twice"]);
  expect(inside.variables.find((v) => v.name === "n")).toMatchObject({ value: "4", scope: "twice" });
  expect(visits.at(-1)!.variables.map((v) => [v.name, v.value])).toEqual([["r", "8"]]);
});

it("writes nested values as code", () => {
  const [visit] = visitsOf("const a = { list: [1, 'b'], f: () => 1 };");
  expect(visit.variables[0].value).toBe('{list: [1, "b"], f: function f}');
});
