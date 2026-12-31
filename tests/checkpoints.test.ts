import { createTranslator } from "next-intl";
import { expect, it } from "vitest";
import { markOnce } from "@/grading/checkpoints";
import en from "../messages/en.json";
import id from "../messages/id.json";

const code = "let total = 0;\nfor (let i = 0; i < 2; i++) {\n  total += i;\n}\nconsole.log(total);";
const at = (line: number, visit: number) => ({ line, visit, variables: ["total"] });

it("names the visit only for a line that runs more than once", () => {
  const checkpoints = markOnce(code, undefined, [at(1, 1), at(3, 1), at(3, 2), at(5, 1)]);
  expect(checkpoints.map((c) => c.once)).toEqual([true, false, false, true]);
  const labels = (locale: "id" | "en", messages: typeof id) => {
    const t = createTranslator({ locale, messages, namespace: "round" });
    return checkpoints.map(({ line, visit, once }) => t("checkpoint", { line, visit: once ? 0 : visit }));
  };
  expect(labels("id", id)).toEqual([
    "Setelah baris 1 dijalankan",
    "Setelah baris 3 dijalankan pertama kali",
    "Setelah baris 3 dijalankan kali ke-2",
    "Setelah baris 5 dijalankan",
  ]);
  expect(labels("en", en as typeof id)[2]).toBe("After line 3 runs for the 2nd time");
});
