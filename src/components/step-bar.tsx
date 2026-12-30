"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";

interface Props {
  step: number;
  total: number;
  /** First step where a guess differs from the program, or -1. */
  differsAt?: number;
  onStep: (step: number) => void;
}

/** One segment per step, with buttons to move through them. */
export function StepBar({ step, total, differsAt = -1, onStep }: Props) {
  const t = useTranslations("stepper");
  const at = (n: number) => `${(n / total) * 100}%`;
  return (
    <>
      <input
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
        <button type="button" disabled={step === 0} onClick={() => onStep(step - 1)}>{t("back")}</button>
        <button type="button" className="primary" disabled={step === total - 1} onClick={() => onStep(step + 1)}>{t("next")}</button>
        <output>{t("step", { step: step + 1, total })}</output>
      </div>
    </>
  );
}
