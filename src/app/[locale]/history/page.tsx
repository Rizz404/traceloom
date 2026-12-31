import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { levels, phases } from "@/content/roadmap";
import { db } from "@/db";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { mistakeLabels } from "@/grading/labels";
import { filterHistory, parseHistoryFilter } from "@/rounds/filter";
import { historyOf } from "@/rounds/progress";
import { taskTypes } from "@/rounds/random";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("history"))("title") };
}

export default async function HistoryPage({ searchParams }: { searchParams: Promise<Record<string, unknown>> }) {
  const [query, t, types, mistake, format, locale, user] = await Promise.all([
    searchParams,
    getTranslations("history"),
    getTranslations("taskType"),
    getTranslations("mistake"),
    getFormatter(),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const filter = parseHistoryFilter((name) => query[name]);
  const all = await historyOf(db, user.id);
  const items = filterHistory(all, filter);

  const selects: { name: "mode" | "phase" | "topic" | "type" | "result" | "label"; options: [string, string][] }[] = [
    { name: "mode", options: (["continue", "random", "interview"] as const).map((m) => [m, t(m)]) },
    { name: "phase", options: phases.map((p) => [String(p.number), `${p.number}. ${p.title[locale]}`]) },
    { name: "topic", options: phases.flatMap((p) => p.topics).filter((x) => x.levels.length).map((x) => [x.id, x.title[locale]]) },
    { name: "type", options: taskTypes.map((type) => [type, types(type)]) },
    { name: "result", options: (["correct", "wrong"] as const).map((r) => [r, t(r)]) },
    { name: "label", options: mistakeLabels.map((l) => [l, mistake(l)]) },
  ];

  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
        <p>{all.length ? t("intro") : t("empty")}</p>
      </div>
      {all.length > 0 && (
        <form className="question" key={JSON.stringify(filter)}>
          <details className="panel" open={Object.values(filter).some(Boolean)}>
            <summary>{t("filter")}</summary>
            <div className="fields">
              <label className="field">
                {t("search")}
                <input name="text" type="search" maxLength={100} defaultValue={filter.text} />
              </label>
              {selects.map(({ name, options }) => (
                <label className="field" key={name}>
                  {t(name)}
                  <select name={name} defaultValue={String(filter[name] ?? "")}>
                    <option value="">{t("all")}</option>
                    {options.map(([value, text]) => (
                      <option key={value} value={value}>{text}</option>
                    ))}
                  </select>
                </label>
              ))}
              {(["from", "to"] as const).map((name) => (
                <label className="field" key={name}>
                  {t(name)}
                  <input name={name} type="date" defaultValue={filter[name]} />
                </label>
              ))}
            </div>
            <div className="actions">
              <button type="submit">{t("apply")}</button>
              <Link href="/history">{t("reset")}</Link>
              <p>{t("found", { count: items.length })}</p>
            </div>
          </details>
        </form>
      )}
      {items.length > 0 && (
        <div className="question table">
          <table>
            <thead>
              <tr>
                <th scope="col">{t("question")}</th>
                <th scope="col">{t("mode")}</th>
                <th scope="col">{t("result")}</th>
                <th scope="col">{t("date")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ roundId, position, mode, submittedAt, question, result }) => (
                <tr key={`${roundId}-${position}`}>
                  <th scope="row">
                    <Link href={`/round/${roundId}#result-${position + 1}`}>
                      {levels.find((l) => l.id === question.level)?.title[locale] ?? question.level}
                    </Link>
                    , {types(question.task.type)}
                  </th>
                  <td>{t(mode)}</td>
                  <td>{result?.correct ? t("correct") : t("wrong")}</td>
                  <td>{format.dateTime(submittedAt!, { dateStyle: "medium", timeStyle: "short" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
