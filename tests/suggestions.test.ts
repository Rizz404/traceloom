import { readdirSync, readFileSync } from "node:fs";
import { CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import { EditorState } from "@codemirror/state";
import { expect, it } from "vitest";
import { suggest, words } from "@/components/suggestions";
import { type Language, languages } from "@/engine/language";

/** Labels offered at the end of the text. */
async function labels(language: Language, text: string): Promise<string[]> {
  const context = new CompletionContext(EditorState.create({ doc: text }), text.length, false);
  const results = await Promise.all(suggest(language).map((source) => source(context)));
  return results.filter((r): r is CompletionResult => r !== null).flatMap((r) => r.options.map((o) => o.label));
}

it.each(languages)("offers only words the %s engine knows", (language) => {
  const folder = language === "typescript" ? "src/engine" : `src/engine/${language}`;
  const source = readdirSync(folder)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => readFileSync(`${folder}/${f}`, "utf8"))
    .join("\n");
  const { names, members, methods } = words[language];
  const all = [names, methods, ...Object.keys(members), ...Object.values(members)].flatMap((w) => w.split(" "));
  expect(all.filter((word) => !new RegExp(`\\b${word}\\b`).test(source))).toEqual([]);
});

it("knows what follows a dot", async () => {
  expect(await labels("typescript", "Math.")).toContain("floor");
  expect(await labels("typescript", "Math.")).not.toContain("push");
  expect(await labels("python", "nums.app")).toContain("append");
  expect(await labels("java", "System.out.")).toContain("println");
  expect(await labels("go", "strings.")).toContain("Builder");
  expect(await labels("typescript", "f().")).toContain("push");
});

it("stays quiet in numbers, spreads and empty places", async () => {
  for (const text of ["1.", "[...", "x = "]) expect(await labels("typescript", text)).toEqual([]);
});

it("completes local names in Java, each word once", async () => {
  const found = await labels("java", "int total = 0; String s; to");
  expect(found).toContain("total");
  expect(found.filter((l) => l === "String")).toHaveLength(1);
});
