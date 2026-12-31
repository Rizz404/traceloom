import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { languageNames } from "@/content/languages";
import { currentLanguage } from "@/lib/language";
import { Playground } from "./playground";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("playground"))("title") };
}

export default async function PlaygroundPage() {
  const [t, language] = await Promise.all([getTranslations("playground"), currentLanguage()]);
  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
        <p>{t("intro", { language: languageNames[language] })}</p>
      </div>
      <Playground key={language} language={language} />
    </main>
  );
}
