import { expect, it } from "vitest";
import { movesOf } from "@/components/moves";

const none = undefined;

it("follows values that swap places, also when values repeat", () => {
  expect(movesOf(["2", "5", "4"], ["5", "2", "4"])).toEqual([1, -1, none]);
  expect(movesOf(["1", "3", "1", "2"], ["1", "1", "2", "3"])).toEqual([none, 2, -1, -1]);
});

it("slides the rest forward when the first cell leaves", () => {
  expect(movesOf(["7", "9"], ["4", "7", "9"])).toEqual([1, 1]);
});

it("marks only written and added cells as new", () => {
  expect(movesOf(["2", "2", "4"], ["5", "2", "4"])).toEqual(["new", none, none]);
  expect(movesOf(["1", "2"], ["1"])).toEqual([none, "new"]);
});

it("is still after a pop and on the first step", () => {
  expect(movesOf(["4", "4"], ["4", "4", "4"])).toEqual([none, none]);
  expect(movesOf(["1"], undefined)).toEqual([none]);
});
