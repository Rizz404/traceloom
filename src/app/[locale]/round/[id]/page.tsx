import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { LevelNav, levelAfter } from "@/components/level-nav";
import { NextLevel } from "@/components/next-level";
import { ScoreBlocks } from "@/components/score-blocks";
import { toPublic } from "@/content/public";
import { levels } from "@/content/roadmap";
import { db } from "@/db";
import { noteSteps } from "@/db/schema";
import { forAnswering } from "@/grading/checkpoints";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { loadRound } from "@/rounds";
import { progressOf } from "@/rounds/progress";
import { startLevel } from "../../actions";
import { InterviewNotes } from "./interview-notes";
import { Labels } from "./labels";
import { Report } from "./report";
import { Result } from "./result";
import { RoundForm } from "./round-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("round"))("title") };
}

export default async function RoundPage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, locale, t, r, talk, l, user] = await Promise.all([
    params,
    getLocale(),
    getTranslations("round"),
    getTranslations("result"),
    getTranslations("interview"),
    getTranslations("level"),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const found = await loadRound(db, user.id, id);
  if (!found) notFound();
  const { round, questions } = found;
  const level = levels.find((l) => l.id === round.level);
  const finished = round.submittedAt ? level : undefined;
  const passed = finished && (await progressOf(db, user.id)).get(finished.id)?.status === "LULUS";
  const next = finished && levelAfter(finished.id);
  const interview = round.mode === "interview";
  const spent = Math.round(((round.submittedAt?.getTime() ?? Date.now()) - round.createdAt.getTime()) / 60_000);
  const title = interview
    ? talk(round.submittedAt ? (round.score ? "passed" : "failed") : "title")
    : round.submittedAt
      ? t("score", { score: round.score ?? 0 })
      : t("title");

  return (
    <main>
      <div className={round.submittedAt ? "page-head band" : "page-head"}>
        {level && (
          <p className="back">
            <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
          </p>
        )}
        <h1>{title}</h1>
        <p>
          {interview
            ? round.submittedAt
              ? talk("spent", { spent, minutes: round.minutes ?? 0 })
              : talk("roundIntro")
            : !round.submittedAt && t("intro")}{" "}
          {round.repeated && t("repeated")}
        </p>
        {round.submittedAt && <ScoreBlocks results={questions.map((q) => q.result!.correct)} />}
        {finished && (
          <form className="actions" action={startLevel.bind(null, finished.id)}>
            {passed && next && <NextLevel href={`/level/${next.id}`}>{l("goOn", { level: next.title[locale] })}</NextLevel>}
            <button type="submit" className={passed && next ? undefined : "primary"}>{l("again")}</button>
          </form>
        )}
      </div>
      {interview && !round.submittedAt && (
        <InterviewNotes
          roundId={round.id}
          notes={round.notes}
          left={round.createdAt.getTime() + (round.minutes ?? 0) * 60_000 - Date.now()}
        />
      )}
      {round.submittedAt && round.notes && (
        <section className="question" aria-labelledby="notes-title">
          <h2 id="notes-title">{talk("notesTitle")}</h2>
          <p>{talk("compare")}</p>
          {noteSteps.map((step) => (
            <div key={step}>
              <h3>{talk(step)}</h3>
              <pre className="note">{round.notes?.[step].trim() || talk("nothing")}</pre>
            </div>
          ))}
        </section>
      )}
      {round.submittedAt ? (
        questions.map((q) => (
          <Result
            key={q.position}
            number={q.position + 1}
            question={q.question}
            answer={q.answer}
            grade={q.result!}
            showLevel={!level}
          >
            {(!q.result!.correct || q.result!.labels) && (
              <Labels roundId={round.id} position={q.position} labels={q.result!.labels ?? []} />
            )}
            <div className="actions">
              <Link className="button" href={`/round/${round.id}/question/${q.position + 1}/retry`}>{r("retry")}</Link>
              <Link href={`/round/${round.id}/question/${q.position + 1}`}>{r("attempts")}</Link>
            </div>
            <Report roundId={round.id} position={q.position} />
          </Result>
        ))
      ) : (
        <RoundForm
          roundId={round.id}
          items={questions.map((q) => ({
            question: forAnswering(toPublic(q.question)),
            answer: q.answer,
            revision: q.revision,
          }))}
        />
      )}
      {finished && <LevelNav id={finished.id} />}
    </main>
  );
}
