import { expect, it } from "vitest";
import { limitRate } from "@/lib/rate-limit";

it("limits each key on its own and forgets after a minute", () => {
  limitRate("a", 2, 0);
  limitRate("a", 2, 1000);
  expect(() => limitRate("a", 2, 2000)).toThrow("Too many requests");
  limitRate("b", 2, 2000);
  limitRate("a", 2, 60_500);
  expect(() => limitRate("a", 2, 60_600)).toThrow("Too many requests");
  limitRate("a", 2, 61_500);
});
