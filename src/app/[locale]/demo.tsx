"use client";

import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { StepBar } from "@/components/step-bar";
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

  function choose(next: Guess) {
    setPicked(next);
    const parts = divergence(guesses[next].map((line) => ({ line })), program);
    setStep(parts < 0 ? Math.min(step, program.length - 1) : parts);
  }

  const mineAt = learner[step];
  const programAt = step < program.length ? visit.line : undefined;
  const place = (line: number | undefined) => (line === undefined ? t("ended") : t("atLine", { line }));

  return (
    <main className="stage-page">
      <div className="wrap">
        <div className="page-head">
          <h1>{partsAt < 0 ? t("same") : t("parts", { step: partsAt + 1, mine })}</h1>
          <p>{t("intro")}</p>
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

        <div className="stage">
          <CodeBlock
            code={code}
            line={programAt}
            guess={mineAt === undefined ? undefined : { line: mineAt, label: t("learner", { mine }) }}
          />
          <section className="panel" aria-labelledby="why-title">
            <dl className="duet" aria-live="polite">
              <div>
                <dt>{t("learner", { mine })}</dt>
                <dd className={mineAt === programAt ? undefined : "off"}>{place(mineAt)}</dd>
              </div>
              <div>
                <dt>{t("program")}</dt>
                <dd>{place(programAt)}</dd>
              </div>
            </dl>
            <h2 id="why-title">{partsAt < 0 ? t("whySame") : t("whyParts")}</h2>
            <p>{t.rich(`why.${guess}`, rich)}</p>
            <dl className="state">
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
        </div>
      </div>

      <div className="player">
        <div className="wrap">
          <StepBar step={step} total={steps} differsAt={partsAt} onStep={setStep} />
        </div>
      </div>
    </main>
  );
}
