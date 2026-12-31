import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Mark } from "@/components/score-blocks";
import { questionsOf } from "@/content";
import { levels, phases } from "@/content/roadmap";
import { db } from "@/db";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { type LevelHistory, nextLevel, progressOf } from "@/rounds/progress";
import { signIn } from "../actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("roadmap"))("title") };
}

export default async function RoadmapPage() {
  const [t, locale, user] = await Promise.all([getTranslations("roadmap"), getLocale(), currentUser()]);
  const progress = user ? await progressOf(db, user.id) : new Map<string, LevelHistory>();
  const next = nextLevel(progress, (id) => questionsOf(id).length >= 3);
  const nextTitle = levels.find((l) => l.id === next)?.title[locale];

  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
        <div className="actions">
          {nextTitle && (
            <Link className="button primary" href={`/level/${next}`}>
              {t(progress.size ? "next" : "first", { level: nextTitle })}
            </Link>
          )}
          {user ? (
            <Link className="button" href="/placement">{t("placement")}</Link>
          ) : (
            <form className="actions" action={signIn}>
              <button type="submit">{t("signIn")}</button>
              <p>{t("signedOut")}</p>
            </form>
          )}
        </div>
      </div>

      <div className="with-index">
        <nav className="index" aria-label={t("index")}>
          <ol>
            {phases.map((phase) => {
              const all = phase.topics.flatMap((topic) => topic.levels);
              const passed = all.filter((level) => progress.get(level.id)?.status === "LULUS").length;
              return (
                <li key={phase.number}>
                  <a href={`#phase-${phase.number}`}>
                    {phase.number}. {phase.title[locale]}
                    {passed > 0 && <small>{t("passed", { passed, total: all.length })}</small>}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div>
          {phases.map((phase) => (
            <section className="phase" key={phase.number} aria-labelledby={`phase-${phase.number}`}>
              <h2 id={`phase-${phase.number}`}>
                {t("phase", { number: phase.number, title: phase.title[locale] })}
              </h2>
              <ul className="topics">
                {phase.topics.map((topic) => (
                  <li key={topic.id}>
                    <h3>{topic.title[locale]}</h3>
                    {topic.levels.length === 0 && (
                      <p>
                        <Link href="/interview">{t("interview")}</Link>
                      </p>
                    )}
                    <ol>
                      {topic.levels.map((level) => {
                        const { status = "BELUM", rounds = [] } = progress.get(level.id) ?? {};
                        const last = rounds.at(-1);
                        const planned = !questionsOf(level.id).length;
                        return (
                          <li key={level.id} className={status === "LULUS" ? "passed" : status === "AKTIF" ? "active" : undefined}>
                            <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
                            {(planned || status !== "BELUM") && (
                              <small>
                                {status === "LULUS" && <Mark correct />}
                                <span>
                                  {planned ? t("planned") : t(`status.${status}`)}
                                  {last && `, ${t("score", { score: last.score })}`}
                                </span>
                              </small>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
