"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { VisitView } from "@/engine/visits";
import { CodeBlock } from "./code-block";
import { StepBar } from "./step-bar";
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
  const scopeName = (scope: string) =>
    scope === "global" || scope === "block" || scope === "loop" || scope === "class" ? t(`scope.${scope}`) : `${scope}()`;

  return (
    <div className="run">
      <CodeBlock code={code} line={visit.line} />
      <div className="player">
        <StepBar step={step} total={visits.length} onStep={setStep} />
      </div>
      <div className="panel">
        <p aria-live="polite">{t("ran", { line: visit.line })}</p>
        {visit.calls.length > 0 && <p>{t("calls", { calls: visit.calls.map((c) => `${c}()`).join(" > ") })}</p>}
        <dl className="state">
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
