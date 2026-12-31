import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { toPublic } from "@/content/public";
import { forAnswering } from "@/grading/checkpoints";
import { db } from "@/db";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { submittedQuestion } from "@/rounds/retry";
import { RetryForm } from "./retry-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("retry"))("title") };
}

export default async function RetryPage({ params }: { params: Promise<{ id: string; number: string }> }) {
  const [{ id, number }, t, locale, user] = await Promise.all([
    params,
    getTranslations("retry"),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const position = Number(number) - 1;
  const found = [0, 1, 2].includes(position) ? await submittedQuestion(db, user.id, id, position) : undefined;
  if (!found) notFound();
  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
      </div>
      <RetryForm roundId={id} position={position} question={forAnswering(toPublic(found.question))} />
    </main>
  );
}
