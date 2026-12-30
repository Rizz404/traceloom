"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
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

export function Demo({ code, program, guesses }: Props) {
  const t = useTranslations("demo");
  const [guess, setGuess] = useState<Guess>("stops");
  const learner = guesses[guess];
  const partsAt = divergence(learner.map((line) => ({ line })), program);
  const [step, setStep] = useState(partsAt);

  const steps = Math.max(program.length, learner.length);
  const visit = program[Math.min(step, program.length - 1)];
  const lines = code.split("\n");

  function choose(next: Guess) {
    setGuess(next);
    setStep(Math.max(0, divergence(guesses[next].map((line) => ({ line })), program)));
  }

  return (
    <main>
      <div className="page-head">
        <div>
          <h1>{partsAt < 0 ? t("same") : t("parts", { step: partsAt })}</h1>
          <p>{t("intro")}</p>
        </div>
      </div>

      <fieldset className="choices">
        <legend>{t("question")}</legend>
        {names.map((name) => (
          <label key={name}>
            <input type="radio" name="guess" checked={guess === name} onChange={() => choose(name)} />
            {t(`guess.${name}`)}
          </label>
        ))}
      </fieldset>

      <section className="panel" aria-labelledby="graph-title">
        <h2 id="graph-title">{t("graph")}</h2>
        <p className="legend">
          <span className="legend-learner">{t("learner")}</span>
          <span className="legend-program">{t("program")}</span>
        </p>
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
          <input
            type="range"
            min={1}
            max={steps}
            value={step + 1}
            aria-label={t("slider")}
            onChange={(e) => setStep(Number(e.target.value) - 1)}
          />
          <button type="button" disabled={step === steps - 1} onClick={() => setStep(step + 1)}>{t("next")}</button>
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

        <section className="panel" aria-labelledby="state-title">
          <h2 id="state-title">{t("state")}</h2>
          <p aria-live="polite">
            {step < program.length ? t("programLine", { line: visit.line }) : t("programDone")}{" "}
            {learner[step] === undefined ? t("learnerDone") : t("learnerLine", { line: learner[step] })}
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
          <p className="why">{t(`why.${guess}`)}</p>
        </section>
      </div>
    </main>
  );
}
