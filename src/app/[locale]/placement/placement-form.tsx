"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { AnswerFields } from "@/components/answer-fields";
import { Inline } from "@/components/prose";
import { QuestionSteps, useQuestion } from "@/components/question-steps";
import { backKeys, SubmitHint, submitKeys, useBackKey, useSubmitKey } from "@/components/shortcuts";
import type { PublicQuestion } from "@/content/public";
import { levels } from "@/content/roadmap";
import type { Language } from "@/engine/language";
import { blankAnswer, hasBlank } from "@/grading/answer";
import { Link } from "@/i18n/navigation";
import { checkPlacement } from "./actions";

export function PlacementForm({ language, questions }: { language: Language; questions: PublicQuestion[] }) {
  const t = useTranslations("placement");
  const round = useTranslations("round");
  const locale = useLocale();
  const [answers, setAnswers] = useState(() => questions.map(blankAnswer));
  const [phase, setPhase] = useState<"editing" | "sending" | "failed">("editing");
  const { current, go, heading, motion } = useQuestion(0);
  const [found, setFound] = useState<{ correct: number; level: string }>();

  async function send() {
    setPhase("sending");
    try {
      setFound(await checkPlacement(language, answers));
      setPhase("editing");
    } catch {
      setPhase("failed");
    }
  }

  const sending = phase === "sending";
  const last = current === questions.length - 1;
  useSubmitKey(found || sending ? undefined : last ? () => void send() : () => go(current + 1));
  useBackKey(found || sending || current === 0 ? undefined : () => go(current - 1));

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

  const question = questions[current];
  return (
    <>
      <QuestionSteps
        current={current}
        disabled={sending}
        onGo={go}
        filled={questions.map((q, i) => !hasBlank(answers[i], q))}
        notes={questions.map((q, i) => round(hasBlank(answers[i], q) ? "empty" : "filled"))}
      />
      <section className={`question ${motion ?? ""}`} key={current} aria-labelledby="question-title">
        <h2 id="question-title" ref={heading} tabIndex={-1}>
          {round("progress", { number: current + 1, total: questions.length })}
        </h2>
        <p className="why"><Inline text={question.prompt[locale]} /></p>
        <fieldset className="bare" disabled={sending}>
          <AnswerFields
            disabled={sending}
            question={question}
            answer={answers[current]}
            name={`p${current}`}
            onChange={(answer) => setAnswers((all) => all.with(current, answer))}
          />
        </fieldset>
      </section>
      <div className="actions answer-bar">
        {current > 0 && (
          <button type="button" {...backKeys} disabled={sending} onClick={() => go(current - 1)}>{round("back")}</button>
        )}
        {!last ? (
          <button type="button" className="primary" {...submitKeys} onClick={() => go(current + 1)}>{round("next")}</button>
        ) : (
          <button type="button" className="primary" {...submitKeys} disabled={sending} onClick={() => void send()}>
            {sending ? round("sending") : t("send")}
          </button>
        )}
        <SubmitHint />
        <Link href="/roadmap">{t("skip")}</Link>
        <p role="alert">{phase === "failed" && t("failed")}</p>
      </div>
    </>
  );
}
