import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { toPublic } from "@/content/public";
import { levels } from "@/content/roadmap";
import { db } from "@/db";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { loadRound } from "@/rounds";
import { Result } from "./result";
import { RoundForm } from "./round-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("round"))("title") };
}

export default async function RoundPage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, locale, t, user] = await Promise.all([
    params,
    getLocale(),
    getTranslations("round"),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const found = await loadRound(db, user.id, id);
  if (!found) notFound();
  const { round, questions } = found;
  const level = levels.find((l) => l.id === round.level);

  return (
    <main>
      {level && (
        <p>
          <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
        </p>
      )}
      <div className="page-head">
        <h1>{round.submittedAt ? t("score", { score: round.score ?? 0 }) : t("title")}</h1>
        <p>
          {!round.submittedAt && t("intro")} {round.repeated && t("repeated")}
        </p>
      </div>
      {round.submittedAt ? (
        questions.map((q) => (
          <Result
            key={q.position}
            number={q.position + 1}
            question={q.question}
            answer={q.answer}
            grade={q.result!}
          />
        ))
      ) : (
        <RoundForm
          roundId={round.id}
          items={questions.map((q) => ({
            question: toPublic(q.question),
            answer: q.answer,
            revision: q.revision,
          }))}
        />
      )}
    </main>
  );
}
