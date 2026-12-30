import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { levels } from "@/content/roadmap";
import { db } from "@/db";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { historyOf } from "@/rounds/progress";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("history"))("title") };
}

export default async function HistoryPage() {
  const [t, types, format, locale, user] = await Promise.all([
    getTranslations("history"),
    getTranslations("taskType"),
    getFormatter(),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const items = await historyOf(db, user.id);

  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{items.length ? t("intro") : t("empty")}</p>
      </div>
      {items.length > 0 && (
        <div className="panel table">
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
