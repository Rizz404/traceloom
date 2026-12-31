"use client";

import { useTransition } from "react";
import { chooseLanguage } from "@/app/[locale]/actions";
import { contentLanguages, languageNames } from "@/content/languages";
import type { Language } from "@/engine/language";

export function LanguageSelect({ language }: { language: Language }) {
  const [busy, startTransition] = useTransition();
  return (
    <select
      key={language}
      defaultValue={language}
      disabled={busy}
      onChange={(e) => startTransition(() => chooseLanguage(e.target.value))}
    >
      {contentLanguages.map((l) => (
        <option key={l} value={l}>{languageNames[l]}</option>
      ))}
    </select>
  );
}
