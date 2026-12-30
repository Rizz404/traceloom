import { describe, expect, it } from "vitest";
import { questions } from "@/content";
import { toPublic } from "@/content/public";
import { blankAnswer, hasBlank, parseAnswer } from "@/grading/answer";

describe("parseAnswer", () => {
  it.each([
    null,
    "text",
    {},
    { type: "output" },
    { type: "output", text: 5 },
    { type: "output", text: "x".repeat(20_001) },
    { type: "choice", picked: ["0"] },
    { type: "choice", picked: Array(51).fill(0) },
    { type: "trace", values: [["1", 2]] },
    { type: "complexity", count: "1", formula: "n", growth: "huge" },
    { type: "code", code: null },
  ])("refuses %j", (value) => expect(parseAnswer(value)).toBeNull());

  it("drops fields it does not know", () => {
    expect(parseAnswer({ type: "output", text: "a", score: 3 })).toEqual({ type: "output", text: "a" });
  });
});

it.each(questions)("$id starts with a valid blank answer", (question) => {
  const sent = toPublic(question);
  const blank = blankAnswer(sent);
  expect(blank.type).toBe(question.task.type);
  expect(parseAnswer(blank)).toEqual(blank);
  expect(hasBlank(blank, sent)).toBe(true);
});
