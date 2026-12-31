"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { AnswerFields } from "@/components/answer-fields";
import { Inline } from "@/components/prose";
import { SubmitHint, submitKeys, useSubmitKey } from "@/components/submit-key";
import type { PublicQuestion } from "@/content/public";
import { blankAnswer, hasBlank, missingTrace } from "@/grading/answer";
import { useRouter } from "@/i18n/navigation";
import { sendRetry } from "../../../actions";

export function RetryForm({ roundId, position, question }: { roundId: string; position: number; question: PublicQuestion }) {
  const t = useTranslations("retry");
  const locale = useLocale();
  const router = useRouter();
  const [answer, setAnswer] = useState(() => blankAnswer(question));
  const [phase, setPhase] = useState<"editing" | "blank" | "sending" | "failed">("editing");
  const id = useRef<string>(undefined);

  async function send() {
    if (hasBlank(answer, question) || missingTrace(question.task, answer)) return setPhase("blank");
    setPhase("sending");
    try {
      await sendRetry((id.current ??= crypto.randomUUID()), roundId, position, answer);
      router.push(`/round/${roundId}/question/${position + 1}`);
    } catch {
      setPhase("failed");
    }
  }

  useSubmitKey(phase === "sending" ? undefined : () => void send());

  return (
    <section className="question">
      <p className="why"><Inline text={question.prompt[locale]} /></p>
      <fieldset className="bare" disabled={phase === "sending"}>
        <AnswerFields
          disabled={phase === "sending"}
          question={question}
          answer={answer}
          name="retry"
          onChange={(next) => {
            setAnswer(next);
            setPhase("editing");
          }}
        />
      </fieldset>
      <div className="actions answer-bar">
        <button type="button" className="primary" {...submitKeys} disabled={phase === "sending"} onClick={() => void send()}>
          {phase === "sending" ? t("sending") : t("send")}
        </button>
        <SubmitHint />
        <p role="alert">
          {phase === "blank" && t("blank")}
          {phase === "failed" && t("failed")}
        </p>
      </div>
    </section>
  );
}
