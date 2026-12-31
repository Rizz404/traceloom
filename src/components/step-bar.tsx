"use client";

import { useTranslations } from "next-intl";
import { type CSSProperties, useRef } from "react";
import { useArrowKeys } from "./shortcuts";

interface Props {
  step: number;
  total: number;
  /** First step where a guess differs from the program, or -1. */
  differsAt?: number;
  onStep: (step: number) => void;
}

/** How much of the program that belongs to this bar is on screen. */
function visibleHeight(bar: Element): number {
  const program = bar.closest(".run, .demo");
  if (!program?.checkVisibility()) return 0;
  const { top, bottom } = program.getBoundingClientRect();
  return Math.min(bottom, innerHeight) - Math.max(top, 0);
}

/** One segment per step, with buttons to move through them. */
export function StepBar({ step, total, differsAt = -1, onStep }: Props) {
  const t = useTranslations("stepper");
  const bar = useRef<HTMLInputElement>(null);
  // With several programs on a page, the arrow keys move the one that fills most of the screen.
  const isActive = () => {
    const mine = visibleHeight(bar.current!);
    return mine > 0 && [...document.querySelectorAll(".player input")].every((other) => visibleHeight(other) <= mine);
  };
  useArrowKeys(isActive, (by) => {
    if (step + by >= 0 && step + by < total) onStep(step + by);
  });
  const at = (n: number) => `${(n / total) * 100}%`;
  return (
    <>
      <input
        ref={bar}
        type="range"
        min={1}
        max={total}
        value={step + 1}
        aria-label={t("slider")}
        aria-valuetext={t("step", { step: step + 1, total })}
        style={{ "--segment": at(1), "--gap": total > 60 ? "0px" : "3px", "--fill": at(step + 1), "--from": at(Math.max(differsAt, 0)), "--to": at(differsAt + 1) } as CSSProperties}
        onChange={(e) => onStep(Number(e.target.value) - 1)}
      />
      <div className="controls">
        <button type="button" aria-keyshortcuts="ArrowLeft" disabled={step === 0} onClick={() => onStep(step - 1)}>{t("back")}</button>
        <button type="button" className="primary" aria-keyshortcuts="ArrowRight" disabled={step === total - 1} onClick={() => onStep(step + 1)}>{t("next")}</button>
        <output>{t("step", { step: step + 1, total })}</output>
      </div>
    </>
  );
}
