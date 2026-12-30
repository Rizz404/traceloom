import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { questionsOf } from "@/content";
import { phases } from "@/content/roadmap";
import { db } from "@/db";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { type LevelHistory, progressOf } from "@/rounds/progress";
import { signIn, signOut } from "../actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("roadmap"))("title") };
}

export default async function RoadmapPage() {
  const [t, locale, user] = await Promise.all([getTranslations("roadmap"), getLocale(), currentUser()]);
  const progress = user ? await progressOf(db, user.id) : new Map<string, LevelHistory>();

  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
        <form className="account" action={user ? signOut : signIn}>
          <p>{user ? t("signedIn", { name: user.name }) : t("signedOut")}</p>
          <button type="submit" className={user ? undefined : "primary"}>
            {user ? t("signOut") : t("signIn")}
          </button>
          {user && <Link href="/data">{t("data")}</Link>}
          {user && <Link href="/placement">{t("placement")}</Link>}
        </form>
      </div>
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
                    return (
                      <li key={level.id}>
                        <Link href={`/level/${level.id}`}>{level.title[locale]}</Link>
                        <span className="quiet">
                          {questionsOf(level.id).length ? t(`status.${status}`) : t("planned")}
                          {last && `, ${t("score", { score: last.score })}`}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
