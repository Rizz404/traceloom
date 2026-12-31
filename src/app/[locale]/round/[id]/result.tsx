import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import { CodeStepper } from "@/components/code-stepper";
import { Inline } from "@/components/prose";
import { Mark } from "@/components/score-blocks";
import { levels } from "@/content/roadmap";
import type { Question } from "@/content/types";
import { visitsOf } from "@/engine/visits";
import type { Answer, Checkpoint, Grade, Growth, Part } from "@/grading";
import { markOnce } from "@/grading/checkpoints";
import { Link } from "@/i18n/navigation";

interface Props {
  number: number;
  question: Question;
  answer: Answer | null;
  grade: Grade;
  /** Heading instead of the question number. */
  title?: string;
  /** False when the page already names the level. */
  showLevel?: boolean;
  /** Labels, links and other controls below the explanation. */
  children?: ReactNode;
}

interface PartsProps {
  parts: Part[];
  /** The parts follow the run of the program, so the first wrong one is where the learner left it. */
  inOrder?: boolean;
  label: (part: Part, i: number) => string;
  value: (text: string, i: number) => string;
}

function Parts({ parts, inOrder, label, value }: PartsProps) {
  const t = useTranslations("result");
  const first = inOrder ? parts.findIndex((part) => !part.correct) : -1;
  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            <th scope="col">{t("part")}</th>
            <th scope="col">{t("given")}</th>
            <th scope="col">{t("expected")}</th>
            <th scope="col">{t("verdict")}</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((part, i) => (
            <tr key={i} className={part.correct ? undefined : "differs"}>
              <th scope="row">{label(part, i)}</th>
              <td>{part.error ? part.error.message : value(part.given, i)}</td>
              <td>{value(part.expected, i)}</td>
              <td>
                {part.correct ? t("correct") : t("wrong")}
                {i === first && <strong>{t("first")}</strong>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Result({ number, question, answer, grade, title, showLevel = true, children }: Props) {
  const t = useTranslations("result");
  const round = useTranslations("round");
  const growth = useTranslations("growth");
  const mistake = useTranslations("mistake");
  const locale = useLocale();
  const level = levels.find((l) => l.id === question.level);
  const { task, choices } = question;
  const code = question.code ?? ("code" in task ? task.code : undefined);
  const written = answer?.type === "code" ? answer.code : undefined;

  const marked = (checkpoints: Checkpoint[]) => ("code" in task ? markOnce(task.code, task.language, checkpoints) : []);
  const checkpoints = task.type === "trace" || (task.type === "output" && grade.trace) ? marked(task.checkpoints ?? []) : [];

  function cellLabel(i: number): string {
    const { line, visit, once, name } = checkpoints.flatMap((c) => c.variables.map((name) => ({ ...c, name })))[i];
    return `${round("checkpoint", { line, visit: once ? 0 : visit })}: ${name}`;
  }

  function label(part: Part, i: number): string {
    switch (task.type) {
      case "choice":
        return choices?.[i].prompt[locale] ?? "";
      case "output":
        return t("line", { number: i + 1 });
      case "trace":
        return cellLabel(i);
      case "complexity":
        return [round("count", { n: task.n }), round("formula"), round("growth")][i];
      case "code":
        return part.hidden ? t("hiddenTest", { call: task.tests[i].call }) : task.tests[i].call;
    }
  }

  function value(text: string, i: number): string {
    if (text === "") return t("empty");
    if (task.type === "choice") return choices?.[i].options[Number(text)]?.[locale] ?? text;
    if (task.type === "complexity" && i === 2) return growth(text as Growth);
    return text;
  }

  return (
    <section className="question" aria-labelledby={`result-${number}`}>
      <h2 id={`result-${number}`} className="verdict">
        <Mark correct={grade.correct} />
        {title ?? round("question", { number })}:{" "}
        <span className={grade.correct ? "verdict-correct" : "verdict-wrong"}>{grade.correct ? t("correct") : t("wrong")}</span>
      </h2>
      {showLevel && level && (
        <p>
          <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
        </p>
      )}
      <p className="why"><Inline text={question.prompt[locale]} /></p>
      <div className={code || written ? "work" : undefined}>
        {(code || written) && (
          <div>
            {task.type === "output" || task.type === "trace" ? (
              <CodeStepper code={task.code} visits={visitsOf(task.code, task.language)} />
            ) : (
              code && <CodeBlock code={code} />
            )}
            {written && (
              <>
                <h3>{t("yourCode")}</h3>
                <CodeBlock code={written} />
              </>
            )}
          </div>
        )}
        <Parts parts={grade.parts} inOrder={task.type === "output" || task.type === "trace"} label={label} value={value} />
      </div>
      {grade.parts.map(
        ({ counterexample: c }, i) => c && <p key={i} className="why">{t("counterexample", { ...c })}</p>,
      )}
      {grade.trace && task.type === "output" && (
        <>
          <h3>{round("companion")}</h3>
          <p>{t("companion")}</p>
          <Parts
            parts={grade.trace}
            inOrder
            label={(_, i) => cellLabel(i)}
            value={(text) => text || t("empty")}
          />
        </>
      )}
      {grade.labels && <p>{t("mistakes", { labels: grade.labels.map((l) => mistake(l)).join(", ") })}</p>}
      <h3>{t("explanation")}</h3>
      <p className="why"><Inline text={question.explanation[locale]} /></p>
      {children}
    </section>
  );
}
