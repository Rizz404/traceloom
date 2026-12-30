"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeSelect } from "./theme-select";

export function SiteHeader() {
  const t = useTranslations("nav");
  const other = useLocale() === "id" ? "en" : "id";
  return (
    <header className="shell">
      <nav aria-label={t("label")}>
        <Link className="brand" href="/">TraceLoom</Link>
        <div className="pages">
          <Link href="/dashboard">{t("dashboard")}</Link>
          <Link href="/roadmap">{t("roadmap")}</Link>
          <Link href="/random">{t("random")}</Link>
          <Link href="/backlog">{t("backlog")}</Link>
          <Link href="/history">{t("history")}</Link>
          <Link href="/interview">{t("interview")}</Link>
          <Link href="/playground">{t("playground")}</Link>
        </div>
        <Link href={usePathname()} locale={other} lang={other} hrefLang={other}>
          {other === "en" ? "English" : "Indonesia"}
        </Link>
        <ThemeSelect />
      </nav>
    </header>
  );
}
