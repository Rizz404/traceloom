"use client";

import { useLocale, useTranslations } from "next-intl";
import { type ReactNode, useRef } from "react";
import { signIn } from "@/app/[locale]/actions";
import { Link, usePathname } from "@/i18n/navigation";
import { contentLanguages } from "@/content/languages";
import type { Language } from "@/engine/language";
import { LanguageSelect } from "./language-select";
import { ShortcutHelp } from "./shortcut-help";
import { ThemeSelect } from "./theme-select";

const practice = ["random", "backlog", "interview", "playground"] as const;

interface MenuProps {
  id: string;
  label: ReactNode;
  current?: boolean;
  end?: boolean;
  children: ReactNode;
}

function Menu({ id, label, current, end, children }: MenuProps) {
  return (
    <>
      <button type="button" popoverTarget={id} aria-current={current || undefined}>
        {label}
        <svg className="chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" /></svg>
      </button>
      <div
        id={id}
        popover="auto"
        className={end ? "menu end" : "menu"}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
        }}
      >
        {children}
      </div>
    </>
  );
}

export function SiteHeader({ signedIn, language }: { signedIn: boolean; language: Language }) {
  const t = useTranslations("nav");
  const theme = useTranslations("theme");
  const path = usePathname();
  const other = useLocale() === "id" ? "en" : "id";
  const help = useRef<HTMLDialogElement>(null);
  const current = (...hrefs: string[]) => (hrefs.some((h) => path.startsWith(h)) ? "page" : undefined);
  return (
    <>
    <header className="shell">
      <nav aria-label={t("label")}>
        <Link className="brand" href={signedIn ? "/dashboard" : "/"} aria-current={path === "/" ? "page" : undefined}>TraceLoom</Link>
        <div className="pages">
          {signedIn && <Link href="/dashboard" aria-current={current("/dashboard")}>{t("dashboard")}</Link>}
          <Link href="/roadmap" aria-current={current("/roadmap", "/level", "/placement")}>{t("roadmap")}</Link>
          {signedIn ? (
            <>
              <Menu id="practice-menu" label={t("practice")} current={practice.some((p) => path.startsWith(`/${p}`))}>
                {practice.map((p) => (
                  <Link key={p} href={`/${p}`} aria-current={current(`/${p}`)}>{t(p)}</Link>
                ))}
              </Menu>
              <Link href="/history" aria-current={current("/history")}>{t("history")}</Link>
            </>
          ) : (
            <Link href="/playground" aria-current={current("/playground")}>{t("playground")}</Link>
          )}
        </div>
        <Menu id="settings-menu" current={path.startsWith("/data")} end label={
          <>
            <svg className="settings-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7h9m6 0h3M3 17h3m6 0h9" /><circle cx="15" cy="7" r="3" /><circle cx="9" cy="17" r="3" />
            </svg>
            <span>{t("settings")}</span>
          </>
        }>
          {signedIn && <Link href="/data" aria-current={current("/data")}>{t("account")}</Link>}
          <Link href={path} locale={other} lang={other} hrefLang={other}>
            {other === "en" ? "English" : "Bahasa Indonesia"}
          </Link>
          {contentLanguages.length > 1 && (
            <label>
              {t("language")}
              <LanguageSelect language={language} />
            </label>
          )}
          <label>
            {theme("label")}
            <ThemeSelect />
          </label>
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
              help.current?.showModal();
            }}
          >
            {t("shortcuts")}
          </button>
        </Menu>
        {!signedIn && (
          <form action={signIn}>
            <button type="submit" className="start">{t("signIn")}</button>
          </form>
        )}
      </nav>
    </header>
    <ShortcutHelp dialog={help} />
    </>
  );
}
