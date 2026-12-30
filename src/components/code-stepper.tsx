"use client";

import { useTranslations } from "next-intl";
import { type CSSProperties, useState } from "react";
import type { VisitView } from "@/engine/visits";
import { CodeBlock } from "./code-block";
import { StructureView } from "./structure-view";

/** A program with controls to run it line by line. */
export function CodeStepper({ code, visits }: { code: string; visits: VisitView[] }) {
  const t = useTranslations("stepper");
  const [step, setStep] = useState<number | null>(null);

  if (step === null)
    return (
      <>
        <CodeBlock code={code} />
        {visits.length > 0 && (
          <button type="button" onClick={() => setStep(0)}>{t("start")}</button>
        )}
      </>
    );

  const visit = visits[step];
  const last = visits.length - 1;
  const scopeName = (scope: string) =>
    scope === "global" || scope === "block" || scope === "loop" || scope === "class" ? t(`scope.${scope}`) : `${scope}()`;

  return (
    <div className="columns">
      <div>
        <CodeBlock code={code} line={visit.line} />
        <div className="stepper">
          <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>{t("back")}</button>
          <button type="button" disabled={step === last} onClick={() => setStep(step + 1)}>{t("next")}</button>
          <input
            type="range"
            min={1}
            max={visits.length}
            value={step + 1}
            aria-label={t("slider")}
            style={{ "--fill": `${last ? (step / last) * 100 : 100}%` } as CSSProperties}
            onChange={(e) => setStep(Number(e.target.value) - 1)}
          />
          <output>{t("step", { step: step + 1, total: visits.length })}</output>
        </div>
      </div>
      <div>
        <p aria-live="polite">{t("ran", { line: visit.line })}</p>
        {visit.calls.length > 0 && <p>{t("calls", { calls: visit.calls.map((c) => `${c}()`).join(" > ") })}</p>}
        <dl>
          {visit.variables.map(({ id, name, value, scope }) => (
            <div key={id}>
              <dt>{name}</dt>
              <dd>
                {value} <span className="quiet">{scopeName(scope)}</span>
              </dd>
            </div>
          ))}
        </dl>
        {visit.structures.map((structure, i) => (
          <StructureView key={i} structure={structure} />
        ))}
        <h4>{t("output")}</h4>
        <pre className="mono">{visit.output.join("\n") || t("noOutput")}</pre>
      </div>
    </div>
  );
}
