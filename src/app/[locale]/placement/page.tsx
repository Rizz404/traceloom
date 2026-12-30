import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { toPublic } from "@/content/public";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { placementQuestions } from "@/rounds/placement";
import { PlacementForm } from "./placement-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("placement"))("title") };
}

export default async function PlacementPage() {
  const [t, locale, user] = await Promise.all([getTranslations("placement"), getLocale(), currentUser()]);
  if (!user) return redirect({ href: "/roadmap", locale });
  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro", { count: placementQuestions.length })}</p>
      </div>
      <PlacementForm questions={placementQuestions.map(({ question }) => toPublic(question))} />
    </main>
  );
}
