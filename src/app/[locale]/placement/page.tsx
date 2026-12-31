import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { toPublic } from "@/content/public";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { currentLanguage } from "@/lib/language";
import { placementQuestions } from "@/rounds/placement";
import { PlacementForm } from "./placement-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("placement"))("title") };
}

export default async function PlacementPage() {
  const [t, locale, user] = await Promise.all([getTranslations("placement"), getLocale(), currentUser()]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const language = await currentLanguage();
  const questions = placementQuestions(language).map(({ question }) => toPublic(question));
  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro", { count: questions.length })}</p>
      </div>
      <PlacementForm key={language} language={language} questions={questions} />
    </main>
  );
}
