"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Which question is on screen. Moving puts the focus on its heading, for keyboards and screen readers. */
export function useQuestion(first: number | (() => number)) {
  const [current, setCurrent] = useState(first);
  const [motion, setMotion] = useState<"to-next" | "to-back">();
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (to: number) => {
    flushSync(() => {
      setMotion(to > current ? "to-next" : "to-back");
      setCurrent(to);
    });
    heading.current?.focus();
  };
  return { current, go, heading, motion };
}

interface Props {
  current: number;
  /** What to say about each question, for example that it is still empty. */
  notes: string[];
  filled: boolean[];
  disabled?: boolean;
  onGo: (to: number) => void;
}

export function QuestionSteps({ current, notes, filled, disabled, onGo }: Props) {
  const t = useTranslations("round");
  return (
    // A long list would cover too much of the screen to stay in view.
    <nav className={notes.length > 3 ? undefined : "steps-bar"} aria-label={t("list")}>
      <ol className="question-steps">
        {notes.map((note, i) => (
          <li key={i}>
            <button type="button" className={filled[i] ? "filled" : undefined} disabled={disabled} aria-current={i === current ? "step" : undefined} onClick={() => onGo(i)}>
              {t("question", { number: i + 1 })} <small>{note}</small>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
