import type { Language } from "@/engine/language";

/** Languages a learner can choose. A language joins when all its levels are written. */
export const contentLanguages: Language[] = ["typescript", "python", "java", "go"];

export const languageNames: Record<Language, string> = { typescript: "TypeScript", python: "Python", java: "Java", go: "Go" };
