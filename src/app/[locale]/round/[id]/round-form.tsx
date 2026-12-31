"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { AnswerFields } from "@/components/answer-fields";
import { Inline } from "@/components/prose";
import { QuestionSteps, useQuestion } from "@/components/question-steps";
import { backKeys, SubmitHint, submitKeys, useBackKey, useSubmitKey } from "@/components/shortcuts";
import type { PublicQuestion } from "@/content/public";
import type { Answer } from "@/grading";
import { blankAnswer, hasBlank, missingTrace } from "@/grading/answer";
import { saveAnswer, submit } from "./actions";

interface Item {
  question: PublicQuestion;
  answer: Answer | null;
  revision: number;
}

type Status = "idle" | "saving" | "saved" | "failed" | "conflict";

/** What saving needs between renders. */
interface Draft {
  revision: number;
  pending: Answer | null;
  running: Promise<boolean> | null;
  timer?: ReturnType<typeof setTimeout>;
}

const SAVE_DELAY = 800;

export function RoundForm({ roundId, items }: { roundId: string; items: Item[] }) {
  const t = useTranslations("round");
  const locale = useLocale();
  const [answers, setAnswers] = useState(() => items.map((i) => i.answer ?? blankAnswer(i.question)));
  const [statuses, setStatuses] = useState<Status[]>(() => items.map(() => "idle"));
  /** The newer answer from another device, while the learner has to choose. */
  const [theirs, setTheirs] = useState<(Answer | null)[]>(() => items.map(() => null));
  const [phase, setPhase] = useState<"editing" | "confirm" | "untraced" | "sending" | "failed">("editing");
  const drafts = useRef<Draft[]>(
    items.map(({ revision }) => ({ revision, pending: null, running: null })),
  );

  // A resumed round opens at the first question that still needs an answer.
  const { current, go, heading, motion } = useQuestion(() => {
    const blank = answers.findIndex((a, i) => hasBlank(a, items[i].question));
    return blank < 0 ? items.length - 1 : blank;
  });

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (drafts.current.some((d) => d.pending || d.running)) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const setStatus = (i: number, status: Status) => setStatuses((all) => all.with(i, status));

  function change(i: number, answer: Answer) {
    const draft = drafts.current[i];
    setAnswers((all) => all.with(i, answer));
    setPhase("editing");
    draft.pending = answer;
    clearTimeout(draft.timer);
    // During a conflict nothing is sent until the learner has chosen.
    if (!theirs[i]) draft.timer = setTimeout(() => void flush(i), SAVE_DELAY);
  }

  /** Sends what is pending, one request at a time. False when something is still unsaved. */
  function flush(i: number): Promise<boolean> {
    const draft = drafts.current[i];
    clearTimeout(draft.timer);
    draft.running ??= send(i, draft).finally(() => {
      draft.running = null;
    });
    return draft.running;
  }

  async function send(i: number, draft: Draft): Promise<boolean> {
    while (draft.pending) {
      const answer = draft.pending;
      draft.pending = null;
      setStatus(i, "saving");
      try {
        const result = await saveAnswer(roundId, i, draft.revision, answer);
        draft.revision = result.revision;
        if (!result.saved) {
          draft.pending ??= answer;
          setTheirs((all) => all.with(i, result.answer ?? blankAnswer(items[i].question)));
          setStatus(i, "conflict");
          return false;
        }
      } catch {
        draft.pending ??= answer;
        setStatus(i, "failed");
        return false;
      }
      setStatus(i, "saved");
    }
    return true;
  }

  function resolve(i: number, keepMine: boolean) {
    const other = theirs[i];
    setTheirs((all) => all.with(i, null));
    if (keepMine) return void flush(i);
    drafts.current[i].pending = null;
    if (other) setAnswers((all) => all.with(i, other));
    setStatus(i, "saved");
  }

  const blanks = answers.flatMap((a, i) => (hasBlank(a, items[i].question) ? [i] : []));
  const untraced = answers.flatMap((a, i) => (missingTrace(items[i].question.task, a) ? [i] : []));
  const unsaved = statuses.flatMap((s, i) => (s === "failed" || s === "conflict" ? [i] : []));
  const list = (all: number[]) => all.map((i) => i + 1).join(", ");
  /** Where the learner has to look before the round can be sent. */
  const problem = { confirm: blanks, untraced, failed: unsaved }[phase as string]?.find((i) => i !== current);

  function move(to: number) {
    if (!theirs[current]) void flush(current);
    setPhase("editing");
    go(to);
  }

  async function finish() {
    if (untraced.length) return setPhase("untraced");
    if (blanks.length && phase !== "confirm") return setPhase("confirm");
    setPhase("sending");
    const saved = theirs.some(Boolean) ? [false] : await Promise.all(items.map((_, i) => flush(i)));
    if (saved.includes(false)) return setPhase("failed");
    try {
      await submit(roundId);
    } catch {
      setPhase("failed");
    }
  }

  const { question } = items[current];
  const status = statuses[current];
  const sending = phase === "sending";
  const last = current === items.length - 1;
  useSubmitKey(sending ? undefined : last ? () => void finish() : () => move(current + 1));
  useBackKey(sending || current === 0 ? undefined : () => move(current - 1));

  return (
    <>
      {items.length > 1 && (
        <QuestionSteps
          current={current}
          disabled={sending}
          onGo={move}
          filled={items.map((_, i) => !blanks.includes(i))}
          notes={items.map((_, i) => t(unsaved.includes(i) ? `saving.${statuses[i] as "failed" | "conflict"}` : blanks.includes(i) ? "empty" : "filled"))}
        />
      )}
      <section className={`question ${motion ?? ""}`} key={current} aria-labelledby="question-title">
        <div className="split">
          <h2 id="question-title" ref={heading} tabIndex={-1}>
            {t("progress", { number: current + 1, total: items.length })}
          </h2>
          <p className="quiet" role="status">{status !== "idle" && t(`saving.${status}`)}</p>
        </div>
        <p className="why"><Inline text={question.prompt[locale]} /></p>
        {theirs[current] && (
          <div className="notice" role="alert">
            <p>{t("conflict")}</p>
            <button type="button" onClick={() => resolve(current, true)}>{t("keepMine")}</button>
            <button type="button" onClick={() => resolve(current, false)}>{t("useTheirs")}</button>
          </div>
        )}
        {status === "failed" && (
          <button type="button" onClick={() => void flush(current)}>{t("retry")}</button>
        )}
        <fieldset className="bare" disabled={sending}>
          <AnswerFields
            disabled={sending}
            question={question}
            answer={answers[current]}
            name={`q${current}`}
            onChange={(answer) => change(current, answer)}
          />
        </fieldset>
      </section>

      <details className="panel question">
        <summary>{t("checklist")}</summary>
        <ul className="bullets">
          {(["values", "binding", "limits", "flow", "logs", "formula"] as const).map((key) => (
            <li key={key}>{t(`checks.${key}`)}</li>
          ))}
        </ul>
      </details>

      <div className="actions answer-bar">
        {current > 0 && (
          <button type="button" {...backKeys} disabled={sending} onClick={() => move(current - 1)}>{t("back")}</button>
        )}
        {last ? (
          <button type="button" className="primary" {...submitKeys} disabled={sending} onClick={() => void finish()}>
            {sending ? t("sending") : phase === "confirm" ? t("submitAnyway") : t(items.length === 1 ? "submitOne" : "submit")}
          </button>
        ) : (
          <button type="button" className="primary" {...submitKeys} onClick={() => move(current + 1)}>{t("next")}</button>
        )}
        <SubmitHint />
        <p role="alert">
          {phase === "confirm" && t("blank", { questions: list(blanks) })}
          {phase === "untraced" && t("untraced", { questions: list(untraced) })}
          {phase === "failed" && t("submitFailed")}
        </p>
        {problem !== undefined && (
          <button type="button" onClick={() => move(problem)}>{t("open", { number: problem + 1 })}</button>
        )}
      </div>
    </>
  );
}
