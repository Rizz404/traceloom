"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

const themes = ["system", "light", "dark"] as const;

export function ThemeSelect() {
  const t = useTranslations("theme");
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    select.current!.value = document.documentElement.dataset.theme ?? "system";
  }, []);

  function change(theme: string) {
    if (theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    try {
      localStorage.theme = theme;
    } catch {
      // Storage can be blocked; the theme then lasts for this page only.
    }
  }

  return (
    <select ref={select} aria-label={t("label")} defaultValue="system" onChange={(e) => change(e.target.value)}>
      {themes.map((theme) => (
        <option key={theme} value={theme}>{t(theme)}</option>
      ))}
    </select>
  );
}
