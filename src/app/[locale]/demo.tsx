"use client";

import { useTranslations } from "next-intl";
import { type CSSProperties, type ReactNode, useState } from "react";
import { TraceGraph } from "@/components/trace-graph";
import { divergence } from "@/engine/path";
import type { Guess } from "./demo-program";

export interface DemoVisit {
  line: number;
  variables: [name: string, value: string][];
  output: string[];
}

interface Props {
  code: string;
  program: DemoVisit[];
  guesses: Record<Guess, number[]>;
}

const names: Guess[] = ["stops", "skips", "ignored"];
const rich = { code: (chunks: ReactNode) => <code>{chunks}</code> };

export function Demo({ code, program, guesses }: Props) {
  const t = useTranslations("demo");
  const [picked, setPicked] = useState<Guess | null>(null);
  // Until the visitor picks, one wrong guess is shown as an example.
  const guess = picked ?? "stops";
  const mine = picked ? "yes" : "no";
  const learner = guesses[guess];
  const partsAt = divergence(learner.map((line) => ({ line })), program);
  const [step, setStep] = useState(partsAt);

  const steps = Math.max(program.length, learner.length);
  const visit = program[Math.min(step, program.length - 1)];
  const lines = code.split("\n");

  function choose(next: Guess) {
    setPicked(next);
    const parts = divergence(guesses[next].map((line) => ({ line })), program);
    setStep(parts < 0 ? Math.min(step, program.length - 1) : parts);
  }

  return (
    <main>
      <div className="page-head">
        <div>
          <h1>{partsAt < 0 ? t("same") : t("parts", { step: partsAt, mine })}</h1>
          <p>{t("intro")}</p>
        </div>
      </div>

      <fieldset className="choices">
        <legend>{t.rich("question", rich)}</legend>
        {names.map((name) => (
          <label key={name}>
            <input type="radio" name="guess" checked={picked === name} onChange={() => choose(name)} />
            {t(`guess.${name}`)}
          </label>
        ))}
      </fieldset>

      <section className="panel" aria-labelledby="graph-title">
        <div className="graph-head">
          <h2 id="graph-title">{t("graph")}</h2>
          <p className="legend">
            <span className="legend-learner">{t("learner", { mine })}</span>
            <span className="legend-program">{t("program")}</span>
          </p>
        </div>
        <TraceGraph
          program={program.map((v) => v.line)}
          learner={learner}
          lineCount={lines.length}
          step={step}
          partsAt={partsAt}
          label={t("graph")}
        />
        <div className="stepper">
          <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>{t("back")}</button>
          <button type="button" disabled={step === steps - 1} onClick={() => setStep(step + 1)}>{t("next")}</button>
          <input
            type="range"
            min={1}
            max={steps}
            value={step + 1}
            aria-label={t("slider")}
            style={{ "--fill": `${(step / (steps - 1)) * 100}%` } as CSSProperties}
            onChange={(e) => setStep(Number(e.target.value) - 1)}
          />
          <output>{t("step", { step: step + 1, total: steps })}</output>
        </div>
      </section>

      <div className="columns">
        <section className="panel" aria-labelledby="code-title">
          <h2 id="code-title">{t("code")}</h2>
          <ol className="code">
            {lines.map((line, i) => (
              <li key={line} aria-current={i + 1 === visit.line ? "step" : undefined}>
                <code>{line}</code>
              </li>
            ))}
          </ol>
        </section>

        <div className="stack">
        <section className="panel" aria-labelledby="state-title">
          <h2 id="state-title">{t("state")}</h2>
          <p aria-live="polite">
            {step < program.length ? t("programLine", { line: visit.line }) : t("programDone")}{" "}
            {learner[step] === undefined ? t("learnerDone", { mine }) : t("learnerLine", { line: learner[step], mine })}
          </p>
          <dl>
            {visit.variables.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>{t("output")}</dt>
              <dd>{visit.output.join(", ") || t("noOutput")}</dd>
            </div>
          </dl>
        </section>
        <section className="panel" aria-labelledby="why-title">
          <h2 id="why-title">{partsAt < 0 ? t("whySame") : t("whyParts")}</h2>
          <p className="why">{t.rich(`why.${guess}`, rich)}</p>
        </section>
        </div>
      </div>
    </main>
  );
}
