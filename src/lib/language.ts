import { cookies } from "next/headers";
import { contentLanguages } from "@/content/languages";
import type { Language } from "@/engine/language";

const NAME = "language";

export const parseLanguage = (value: unknown): Language => contentLanguages.find((l) => l === value) ?? "typescript";

/** The programming language the learner chose on this device. */
export const currentLanguage = async (): Promise<Language> => parseLanguage((await cookies()).get(NAME)?.value);

export const rememberLanguage = async (language: Language): Promise<void> => {
  (await cookies()).set(NAME, language, { maxAge: 31_536_000, sameSite: "lax", httpOnly: true, path: "/" });
};
