import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { retriesOf, submittedQuestion } from "@/rounds/retry";
import { Result } from "../../result";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("retry"))("attemptsTitle") };
}

/** Every attempt at one question, newest first. */
export default async function AttemptsPage({ params }: { params: Promise<{ id: string; number: string }> }) {
  const [{ id, number }, t, format, locale, user] = await Promise.all([
    params,
    getTranslations("retry"),
    getFormatter(),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const position = Number(number) - 1;
  const first = [0, 1, 2].includes(position) ? await submittedQuestion(db, user.id, id, position) : undefined;
  if (!first) notFound();
  const attempts = [first, ...(await retriesOf(db, user.id, id, position))];

  return (
    <main>
      <div className="page-head band">
        <p className="back">
          <Link href={`/round/${id}#result-${number}`}>{t("back")}</Link>
        </p>
        <h1>{t("attemptsTitle")}</h1>
        <p>{t("attemptsIntro")}</p>
        <div className="actions">
          <Link className="button primary" href={`/round/${id}/question/${number}/retry`}>{t("title")}</Link>
        </div>
      </div>
      {attempts
        .map((a, i) => (
          <Result
            key={i}
            number={i + 1}
            title={t("attempt", {
              number: i + 1,
              date: format.dateTime(a.submittedAt!, { dateStyle: "medium", timeStyle: "short" }),
            })}
            question={first.question}
            answer={a.answer}
            grade={a.result!}
          />
        ))
        .reverse()}
    </main>
  );
}
