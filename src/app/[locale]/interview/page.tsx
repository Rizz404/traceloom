import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { leetcode } from "@/content/leetcode";
import { phases } from "@/content/roadmap";
import { db } from "@/db";
import { leetcodeDone } from "@/db/schema";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { openRoundId } from "@/rounds";
import { markLeetcode, startInterview } from "./actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("interview"))("title") };
}

const topics = phases.flatMap((p) => p.topics);

export default async function InterviewPage({ searchParams }: { searchParams: Promise<Record<string, unknown>> }) {
  const [query, t, random, locale, user] = await Promise.all([
    searchParams,
    getTranslations("interview"),
    getTranslations("random"),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const open = await openRoundId(db, user.id, "interview");
  const rows = await db.select().from(leetcodeDone).where(eq(leetcodeDone.userId, user.id));
  const solved = new Set(rows.map((r) => r.slug));

  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
      </div>
      <form action={startInterview}>
        {query.few !== undefined && <p className="notice" role="alert">{t("few")}</p>}
        {!open && (
          <>
            <fieldset className="choices">
              <legend>{random("scope")}</legend>
              {(["progress", "free"] as const).map((scope) => (
                <label key={scope}>
                  <input type="radio" name="scope" value={scope} defaultChecked={scope === "progress"} />
                  {random(scope)}
                </label>
              ))}
            </fieldset>
            <fieldset className="choices">
              <legend>{t("length")}</legend>
              {[25, 35, 45].map((minutes) => (
                <label key={minutes}>
                  <input type="radio" name="minutes" value={minutes} defaultChecked={minutes === 35} />
                  {t("minutes", { minutes })}
                </label>
              ))}
            </fieldset>
          </>
        )}
        <div className="actions">
          <button type="submit" className="primary">{open ? t("resume") : t("start")}</button>
        </div>
      </form>

      <section className="panel question" aria-labelledby="leetcode-title">
        <h2 id="leetcode-title">{t("leetcodeTitle")}</h2>
        <p className="prose">{t("leetcodeIntro", { done: solved.size, total: leetcode.length })}</p>
        <div className="table">
          <table>
            <thead>
              <tr>
                <th scope="col">{t("problem")}</th>
                <th scope="col">{t("topic")}</th>
                <th scope="col">{t("difficulty")}</th>
                <th scope="col">{t("status")}</th>
              </tr>
            </thead>
            <tbody>
              {leetcode.map(({ slug, title, topic, difficulty }) => (
                <tr key={slug}>
                  <th scope="row">
                    <a href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noreferrer" lang="en">{title}</a>
                  </th>
                  <td>{topics.find((x) => x.id === topic)?.title[locale]}</td>
                  <td>{t(difficulty)}</td>
                  <td>
                    <form action={markLeetcode.bind(null, slug, !solved.has(slug))}>
                      {solved.has(slug) && <>{t("solved")} </>}
                      <button type="submit" aria-label={`${solved.has(slug) ? t("undo") : t("mark")}: ${title}`}>
                        {solved.has(slug) ? t("undo") : t("mark")}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
