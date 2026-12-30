"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { AnswerFields } from "@/components/answer-fields";
import { Inline } from "@/components/prose";
import type { PublicQuestion } from "@/content/public";
import { levels } from "@/content/roadmap";
import { blankAnswer } from "@/grading/answer";
import { Link } from "@/i18n/navigation";
import { checkPlacement } from "./actions";

export function PlacementForm({ questions }: { questions: PublicQuestion[] }) {
  const t = useTranslations("placement");
  const round = useTranslations("round");
  const locale = useLocale();
  const [answers, setAnswers] = useState(() => questions.map(blankAnswer));
  const [phase, setPhase] = useState<"editing" | "sending" | "failed">("editing");
  const [found, setFound] = useState<{ correct: number; level: string }>();

  async function send() {
    setPhase("sending");
    try {
      setFound(await checkPlacement(answers));
      setPhase("editing");
    } catch {
      setPhase("failed");
    }
  }

  if (found) {
    const level = levels.find((l) => l.id === found.level);
    return (
      <section className="panel question" role="status">
        <p>{t("result", { correct: found.correct, total: questions.length, level: level?.title[locale] ?? found.level })}</p>
        <p>{t("onlySuggestion")}</p>
        <div className="actions">
          <Link className="button primary" href={`/level/${found.level}`}>{t("open")}</Link>
          <Link href="/roadmap">{t("roadmap")}</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {questions.map((question, i) => (
        <section className="panel question" key={i} aria-labelledby={`question-${i}`}>
          <h2 id={`question-${i}`}>{round("question", { number: i + 1 })}</h2>
          <p className="why"><Inline text={question.prompt[locale]} /></p>
          <fieldset className="bare" disabled={phase === "sending"}>
            <AnswerFields
              disabled={phase === "sending"}
              question={question}
              answer={answers[i]}
              name={`p${i}`}
              onChange={(answer) => setAnswers((all) => all.with(i, answer))}
            />
          </fieldset>
        </section>
      ))}
      <div className="actions">
        <button type="button" className="primary" disabled={phase === "sending"} onClick={() => void send()}>
          {phase === "sending" ? round("sending") : t("send")}
        </button>
        <Link href="/roadmap">{t("skip")}</Link>
        <p role="alert">{phase === "failed" && t("failed")}</p>
      </div>
    </>
  );
}
