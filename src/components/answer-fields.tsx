"use client";

import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { CodeBlock } from "./code-block";
import type { PublicCheckpoint, PublicQuestion } from "@/content/public";
import type { Answer, Growth } from "@/grading";
import { blankRows, growths, pickOption } from "@/grading/answer";
import { Hint, useSingleKey } from "./shortcuts";

interface Props {
  question: PublicQuestion;
  answer: Answer;
  /** Makes field names unique on the page. */
  name: string;
  onChange: (answer: Answer) => void;
  disabled?: boolean;
}

// Loaded only for coding questions.
const CodeEditor = dynamic(() => import("./code-editor"), { ssr: false, loading: () => <div className="editor" /> });

const plain = { autoComplete: "off", autoCapitalize: "off", spellCheck: false } as const;

interface TraceProps {
  checkpoints: PublicCheckpoint[];
  values: string[][];
  onChange: (values: string[][]) => void;
}

function TraceFields({ checkpoints, values, onChange }: TraceProps) {
  const t = useTranslations("round");
  return (
    <>
    {checkpoints.some((c) => !c.once) && <p className="quiet repeats">{t("repeats")}</p>}
    <ol className="checkpoints">
      {checkpoints.map(({ line, visit, variables, once }, row) => (
        <li key={row}>
          <fieldset>
            <legend>{t("checkpoint", { line, visit: once ? 0 : visit })}</legend>
            {variables.map((variable, column) => (
              <label key={variable}>
                <code>{variable}</code>
                <input
                  {...plain}
                  className="mono"
                  value={values[row][column]}
                  onChange={(e) => onChange(values.with(row, values[row].with(column, e.target.value)))}
                />
              </label>
            ))}
          </fieldset>
        </li>
      ))}
    </ol>
    </>
  );
}

export function AnswerFields({ question, answer, name, onChange, disabled }: Props) {
  const t = useTranslations("round");
  const growth = useTranslations("growth");
  const locale = useLocale();
  const { task } = question;
  useSingleKey("123456789", answer.type === "choice" && !disabled ? (key) => {
    const options = (question.choices ?? []).map((c) => c.options.length);
    onChange({ ...answer, picked: pickOption(answer.picked, options, Number(key)) });
  } : undefined);
  const code = question.code ?? ("code" in task ? task.code : undefined);

  return (
    <div className={code && answer.type !== "code" ? "work" : undefined}>
      {code && <CodeBlock code={code} />}
      <div>

        {answer.type === "choice" &&
          question.choices?.map((choice, i) => (
            <fieldset className="choices" key={i}>
              <legend>{choice.prompt[locale]}</legend>
              {choice.options.map((option, o) => (
                <label key={o}>
                  <input
                    type="radio"
                    name={`${name}-${i}`}
                    checked={answer.picked[i] === o}
                    onChange={() => onChange({ ...answer, picked: answer.picked.with(i, o) })}
                  />
                  {option[locale]}
                  <Hint keys={String(o + 1)} />
                </label>
              ))}
            </fieldset>
          ))}

        {answer.type === "output" && (
          <label className="field">
            {t("output")}
            <textarea
              {...plain}
              className="mono"
              rows={6}
              value={answer.text}
              onChange={(e) => onChange({ ...answer, text: e.target.value })}
            />
          </label>
        )}

        {answer.type === "output" && task.type === "output" && task.checkpoints && (
          <details className="companion" open={task.traceRequired}>
            <summary>{t("companion")}</summary>
            <p>{t(task.traceRequired ? "companionRequired" : "companionOptional")}</p>
            <TraceFields
              checkpoints={task.checkpoints}
              values={answer.trace ?? blankRows(task.checkpoints)}
              onChange={(trace) => onChange({ ...answer, trace })}
            />
          </details>
        )}

        {answer.type === "trace" && task.type === "trace" && (
          <TraceFields
            checkpoints={task.checkpoints}
            values={answer.values}
            onChange={(values) => onChange({ ...answer, values })}
          />
        )}

        {answer.type === "complexity" && task.type === "complexity" && (
          <div className="fields">
            <label className="field">
              {t("count", { n: task.n })}
              <input
                {...plain}
                className="mono"
                inputMode="numeric"
                value={answer.count}
                onChange={(e) => onChange({ ...answer, count: e.target.value })}
              />
            </label>
            <label className="field">
              {t("formula")}
              <input
                {...plain}
                className="mono"
                value={answer.formula}
                aria-describedby={`${name}-formula-hint`}
                onChange={(e) => onChange({ ...answer, formula: e.target.value })}
              />
            </label>
            <label className="field">
              {t("growth")}
              <select
                value={answer.growth ?? ""}
                onChange={(e) => onChange({ ...answer, growth: (e.target.value || null) as Growth | null })}
              >
                <option value="">{t("choose")}</option>
                {growths.map((g) => (
                  <option key={g} value={g}>{growth(g)}</option>
                ))}
              </select>
            </label>
            <p className="quiet hint" id={`${name}-formula-hint`}>{t("formulaHint")}</p>
          </div>
        )}

        {answer.type === "code" && task.type === "code" && (
          <>
            <p>{t("tests", { hidden: task.hiddenTests })}</p>
            <ul className="tests">
              {task.tests.map(({ call, expected }) => (
                <li key={call}>
                  <code>{call}</code> {t("returns")} <code>{expected}</code>
                </li>
              ))}
            </ul>
            <p className="field" id={`${name}-code`}>{t("code")}</p>
            <CodeEditor
              language={task.language}
              value={answer.code}
              labelledBy={`${name}-code`}
              readOnly={disabled}
              onChange={(code) => onChange({ ...answer, code })}
            />
            <p className="quiet">{t(task.language === "java" || task.language === "go" ? "typesChecked" : "typesIgnored")}</p>
          </>
        )}
      </div>
    </div>
  );
}
