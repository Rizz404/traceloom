"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { AnswerFields } from "@/components/answer-fields";
import { Inline } from "@/components/prose";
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

  const blanks = answers.flatMap((a, i) => (hasBlank(a, items[i].question) ? [i + 1] : []));

  const untraced = answers.flatMap((a, i) => (missingTrace(items[i].question.task, a) ? [i + 1] : []));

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

  return (
    <>
      {items.map(({ question }, i) => (
        <section className="panel question" key={i} aria-labelledby={`question-${i}`}>
          <div className="graph-head">
            <h2 id={`question-${i}`}>{t("question", { number: i + 1 })}</h2>
            <p className="quiet" role="status">{statuses[i] !== "idle" && t(`saving.${statuses[i]}`)}</p>
          </div>
          <p className="why"><Inline text={question.prompt[locale]} /></p>
          {theirs[i] && (
            <div className="notice" role="alert">
              <p>{t("conflict")}</p>
              <button type="button" onClick={() => resolve(i, true)}>{t("keepMine")}</button>
              <button type="button" onClick={() => resolve(i, false)}>{t("useTheirs")}</button>
            </div>
          )}
          {statuses[i] === "failed" && (
            <button type="button" onClick={() => void flush(i)}>{t("retry")}</button>
          )}
          <fieldset className="bare" disabled={phase === "sending"}>
            <AnswerFields
              disabled={phase === "sending"}
              question={question}
              answer={answers[i]}
              name={`q${i}`}
              onChange={(answer) => change(i, answer)}
            />
          </fieldset>
        </section>
      ))}

      <details className="panel question">
        <summary>{t("checklist")}</summary>
        <ul className="bullets">
          {(["values", "binding", "limits", "flow", "logs", "formula"] as const).map((key) => (
            <li key={key}>{t(`checks.${key}`)}</li>
          ))}
        </ul>
      </details>

      <div className="actions">
        <button type="button" className="primary" disabled={phase === "sending"} onClick={() => void finish()}>
          {phase === "sending" ? t("sending") : phase === "confirm" ? t("submitAnyway") : t(items.length === 1 ? "submitOne" : "submit")}
        </button>
        <p role="alert">
          {phase === "confirm" && t("blank", { questions: blanks.join(", ") })}
          {phase === "untraced" && t("untraced", { questions: untraced.join(", ") })}
          {phase === "failed" && t("submitFailed")}
        </p>
      </div>
    </>
  );
}
