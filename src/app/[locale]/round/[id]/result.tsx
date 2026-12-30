import { useLocale, useTranslations } from "next-intl";
import { CodeBlock } from "@/components/code-block";
import { CodeStepper } from "@/components/code-stepper";
import { Inline } from "@/components/prose";
import { levels } from "@/content/roadmap";
import type { Question } from "@/content/types";
import { visitsOf } from "@/engine/visits";
import type { Answer, Grade, Growth, Part } from "@/grading";
import { Link } from "@/i18n/navigation";

interface Props {
  number: number;
  question: Question;
  answer: Answer | null;
  grade: Grade;
}

export function Result({ number, question, answer, grade }: Props) {
  const t = useTranslations("result");
  const round = useTranslations("round");
  const growth = useTranslations("growth");
  const mistake = useTranslations("mistake");
  const locale = useLocale();
  const level = levels.find((l) => l.id === question.level);
  const { task, choices } = question;
  const code = question.code ?? ("code" in task ? task.code : undefined);
  const written = answer?.type === "code" ? answer.code : undefined;

  function label(part: Part, i: number): string {
    switch (task.type) {
      case "choice":
        return choices?.[i].prompt[locale] ?? "";
      case "output":
        return t("line", { number: i + 1 });
      case "trace": {
        const cells = task.checkpoints.flatMap((c) => c.variables.map((name) => ({ ...c, name })));
        const { line, visit, name } = cells[i];
        return `${round("checkpoint", { line, visit })}: ${name}`;
      }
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
    <section className="panel question" aria-labelledby={`result-${number}`}>
      <h2 id={`result-${number}`}>
        {round("question", { number })}: {grade.correct ? t("correct") : t("wrong")}
      </h2>
      {level && (
        <p>
          <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
        </p>
      )}
      <p className="why"><Inline text={question.prompt[locale]} /></p>
      {task.type === "output" || task.type === "trace" ? (
        <CodeStepper code={task.code} visits={visitsOf(task.code)} />
      ) : (
        code && <CodeBlock code={code} />
      )}
      {written && (
        <>
          <h3>{t("yourCode")}</h3>
          <CodeBlock code={written} />
        </>
      )}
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
            {grade.parts.map((part, i) => (
              <tr key={i} className={part.correct ? undefined : "differs"}>
                <th scope="row">{label(part, i)}</th>
                <td>{part.error ? part.error.message : value(part.given, i)}</td>
                <td>{value(part.expected, i)}</td>
                <td>{part.correct ? t("correct") : t("wrong")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {grade.parts.map(
        ({ counterexample: c }, i) => c && <p key={i} className="why">{t("counterexample", { ...c })}</p>,
      )}
      {grade.labels && <p>{t("mistakes", { labels: grade.labels.map((l) => mistake(l)).join(", ") })}</p>}
      <h3>{t("explanation")}</h3>
      <p className="why"><Inline text={question.explanation[locale]} /></p>
    </section>
  );
}
