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
  const [step, setStep] = useState(0);
  // Nothing is given away before the visitor has guessed.
  const learner = picked ? guesses[picked] : [];
  const partsAt = divergence(learner.map((line) => ({ line })), program);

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
    <section id="demo" className="demo" aria-labelledby="demo-title">
      <div className="wrap">
        <h2 id="demo-title" aria-live="polite">
          {!picked ? t("title") : partsAt < 0 ? t("same") : t("parts", { step: partsAt + 1 })}
        </h2>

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
            line={picked ? programAt : undefined}
            guess={picked ? { line: mineAt, label: t("learner") } : undefined}
          />
          {!picked ? <p className="panel">{t("intro")}</p> : <section className="panel" aria-labelledby="why-title">
            <dl className="duet" aria-live="polite">
              <div>
                <dt><span className="marker mine" aria-hidden="true" />{t("learner")}</dt>
                <dd className={mineAt === programAt ? undefined : "off"}>{place(mineAt)}</dd>
              </div>
              <div>
                <dt><span className="marker" aria-hidden="true" />{t("program")}</dt>
                <dd>{place(programAt)}</dd>
              </div>
            </dl>
            <h3 id="why-title">{partsAt < 0 ? t("whySame") : t("whyParts")}</h3>
            <p>{t.rich(`why.${picked}`, rich)}</p>
            <dl className="boxes">
              {visit.variables.map(([name, value]) => (
                <div className="block" key={name}>
                  <dt>{name}</dt>
                  <dd><span className="fresh" key={value}>{value}</span></dd>
                </div>
              ))}
              <div className="out">
                <dt>{t("output")}</dt>
                <dd>{visit.output.join(", ") || t("noOutput")}</dd>
              </div>
            </dl>
          </section>}
        </div>
      </div>

      {picked && (
        <div className="player">
          <div className="wrap">
            <StepBar step={step} total={steps} differsAt={partsAt} onStep={setStep} />
          </div>
        </div>
      )}
    </section>
  );
}
