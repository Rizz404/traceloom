import type { Language } from "@/engine/language";

/** Languages a learner can choose. A language joins when all its levels are written. */
export const contentLanguages: Language[] = ["typescript"];

export const languageNames: Record<Language, string> = { typescript: "TypeScript", python: "Python" };
