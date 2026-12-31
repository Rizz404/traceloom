import { expect, it } from "vitest";
import { isSubmitKey } from "@/components/submit-key";

const enter = { key: "Enter", ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, repeat: false, isComposing: false };

it("submits with Ctrl+Enter and Cmd+Enter only", () => {
  expect(isSubmitKey({ ...enter, ctrlKey: true })).toBe(true);
  expect(isSubmitKey({ ...enter, metaKey: true })).toBe(true);
  expect(isSubmitKey(enter)).toBe(false);
  expect(isSubmitKey({ ...enter, ctrlKey: true, shiftKey: true })).toBe(false);
  expect(isSubmitKey({ ...enter, ctrlKey: true, key: "s" })).toBe(false);
});

it("ignores a key that is held down", () => {
  expect(isSubmitKey({ ...enter, ctrlKey: true, repeat: true })).toBe(false);
});
