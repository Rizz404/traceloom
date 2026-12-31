import { expect, it } from "vitest";
import { isBackKey, isPlainKey, isSubmitKey } from "@/components/shortcuts";
import { pickOption } from "@/grading/answer";

const enter = { key: "Enter", ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, repeat: false, isComposing: false };

it("submits with Ctrl+Enter and Cmd+Enter only", () => {
  expect(isSubmitKey({ ...enter, ctrlKey: true })).toBe(true);
  expect(isSubmitKey({ ...enter, metaKey: true })).toBe(true);
  expect(isSubmitKey(enter)).toBe(false);
  expect(isSubmitKey({ ...enter, ctrlKey: true, shiftKey: true })).toBe(false);
  expect(isSubmitKey({ ...enter, ctrlKey: true, key: "s" })).toBe(false);
});

it("goes back with Shift added", () => {
  expect(isBackKey({ ...enter, ctrlKey: true, shiftKey: true })).toBe(true);
  expect(isBackKey({ ...enter, ctrlKey: true })).toBe(false);
  expect(isPlainKey({ ...enter, key: "n", ctrlKey: true })).toBe(false);
});

it("picks options for the first empty part, then for the last one", () => {
  expect(pickOption([null, null], [4, 3], 2)).toEqual([1, null]);
  expect(pickOption([1, null], [4, 3], 4)).toEqual([1, null]);
  expect(pickOption([1, null], [4, 3], 3)).toEqual([1, 2]);
  expect(pickOption([1, 2], [4, 3], 1)).toEqual([1, 0]);
});

it("ignores a key that is held down", () => {
  expect(isSubmitKey({ ...enter, ctrlKey: true, repeat: true })).toBe(false);
});
