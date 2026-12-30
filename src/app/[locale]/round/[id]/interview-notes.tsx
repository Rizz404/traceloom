"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { InterviewNotes } from "@/db/schema";
import { saveInterviewNotes } from "../../interview/actions";

interface Props {
  roundId: string;
  notes: InterviewNotes | null;
  /** Milliseconds left when the server rendered the page. Negative when time is up. */
  left: number;
}

const steps = ["clarify", "approach", "edgeCases", "complexity"] as const;
const SAVE_DELAY = 1000;

export function InterviewNotes({ roundId, notes: saved, left: atStart }: Props) {
  const t = useTranslations("interview");
  const [notes, setNotes] = useState<InterviewNotes>(saved ?? { clarify: "", approach: "", edgeCases: "", complexity: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [left, setLeft] = useState(atStart);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dirty = useRef(false);

  useEffect(() => {
    const end = Date.now() + atStart;
    const tick = setInterval(() => setLeft(end - Date.now()), 1000);
    return () => clearInterval(tick);
  }, [atStart]);

  async function save(next: InterviewNotes) {
    clearTimeout(timer.current);
    if (!dirty.current) return;
    dirty.current = false;
    setStatus("saving");
    try {
      await saveInterviewNotes(roundId, next);
      setStatus("saved");
    } catch {
      dirty.current = true;
      setStatus("failed");
    }
  }

  function change(step: (typeof steps)[number], text: string) {
    const next = { ...notes, [step]: text };
    setNotes(next);
    dirty.current = true;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void save(next), SAVE_DELAY);
  }

  const seconds = Math.max(0, Math.ceil(left / 1000));
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <section className="panel question" aria-labelledby="notes-title">
      <div className="graph-head">
        <h2 id="notes-title">{t("notesTitle")}</h2>
        <p role="timer">{seconds ? t("left", { clock }) : t("timeUp")}</p>
      </div>
      <p>{t("notesIntro")}</p>
      {/* Leaving a field saves at once, so nothing is lost when the next click submits. */}
      <div className="note-steps" onBlur={() => void save(notes)}>
        {steps.map((step) => (
          <label className="field" key={step}>
            {t(step)}
            <textarea rows={3} maxLength={5000} value={notes[step]} onChange={(e) => change(step, e.target.value)} />
          </label>
        ))}
      </div>
      <p className="quiet" role="status">{status !== "idle" && t(`saving.${status}`)}</p>
    </section>
  );
}
