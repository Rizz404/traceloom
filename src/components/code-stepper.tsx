"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { VisitView } from "@/engine/visits";
import { CodeBlock } from "./code-block";
import { StepBar } from "./step-bar";
import { StructureView } from "./structure-view";

/** A list or tree is named after every variable that points into it, so its name changes along the way. */
const sharesName = (a: string, b: string) => a.split(", ").some((name) => b.split(", ").includes(name));

/** A program with controls to run it line by line. */
export function CodeStepper({ code, visits }: { code: string; visits: VisitView[] }) {
  const t = useTranslations("stepper");
  const [shown, setShown] = useState<{ step: number; from?: number }>();

  if (!shown)
    return (
      <>
        <CodeBlock code={code} />
        {visits.length > 0 && (
          <button type="button" onClick={() => setShown({ step: 0 })}>{t("start")}</button>
        )}
      </>
    );

  const { step, from } = shown;
  const visit = visits[step];
  // Changes are only shown between neighbors, not after a jump.
  const before = from !== undefined && Math.abs(step - from) === 1 ? visits[from] : undefined;
  const changed = (id: number, value: string) => before && before.variables.find((v) => v.id === id)?.value !== value;
  const scopeName = (scope: string) =>
    scope === "global" || scope === "block" || scope === "loop" || scope === "class" ? t(`scope.${scope}`) : `${scope}()`;

  return (
    <div className="run">
      <CodeBlock code={code} line={visit.line} />
      <div className="player">
        <StepBar step={step} total={visits.length} onStep={(to) => setShown({ step: to, from: step })} />
      </div>
      <div className="panel">
        <p aria-live="polite">{t("ran", { line: visit.line })}</p>
        {visit.calls.length > 0 && <p>{t("calls", { calls: visit.calls.map((c) => `${c}()`).join(" > ") })}</p>}
        <dl className="state">
          {visit.variables.map(({ id, name, value, scope }) => (
            <div key={id}>
              <dt>{name}</dt>
              <dd>
                {changed(id, value) ? <span className="fresh" key={step}>{value}</span> : value}{" "}
                <span className="quiet">{scopeName(scope)}</span>
              </dd>
            </div>
          ))}
        </dl>
        {visit.structures.map((structure, i) => (
          <StructureView
            key={i}
            step={step}
            structure={structure}
            before={before?.structures.find((s) => s.kind === structure.kind && sharesName(s.name, structure.name))}
          />
        ))}
        <h4>{t("output")}</h4>
        <pre className="mono">{visit.output.join("\n") || t("noOutput")}</pre>
      </div>
    </div>
  );
}
