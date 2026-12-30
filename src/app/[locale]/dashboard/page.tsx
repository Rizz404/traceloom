import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { questionsOf } from "@/content";
import { levels, phases } from "@/content/roadmap";
import { db } from "@/db";
import { Link, redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { backlogOf, reviewOf } from "@/rounds/backlog";
import { historyOf, nextLevel, progressOf, recentRounds } from "@/rounds/progress";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("dashboard"))("title") };
}

const topics = phases.flatMap((p) => p.topics);

export default async function DashboardPage() {
  const [t, format, locale, user] = await Promise.all([
    getTranslations("dashboard"),
    getFormatter(),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const [progress, rounds, backlog, history] = await Promise.all([
    progressOf(db, user.id),
    recentRounds(db, user.id),
    backlogOf(db, user.id),
    historyOf(db, user.id),
  ]);
  const title = (id: string | null) => levels.find((l) => l.id === id)?.title[locale];
  const open = rounds.find((r) => !r.submittedAt && r.mode === "continue");
  const done = rounds.filter((r) => r.submittedAt).slice(0, 5);
  const next = nextLevel(progress, (id) => questionsOf(id).length >= 3);
  const now = new Date();
  const due = backlog.filter((item) => reviewOf(item, history).due <= now);

  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>
          {open
            ? t("open", { level: title(open.level) ?? "" })
            : next
              ? t("next", { level: title(next) ?? "" })
              : t("allDone")}
        </p>
      </div>
      <div className="actions">
        {(open || next) && (
          <Link className="button primary" href={open ? `/round/${open.id}` : `/level/${next}`}>{t("continue")}</Link>
        )}
        <Link className="button" href="/random">{t("random")}</Link>
      </div>

      <section className="panel question" aria-labelledby="due-title">
        <h2 id="due-title">{t("due")}</h2>
        {due.length ? (
          <ul className="bullets">
            {due.map(({ topic }) => (
              <li key={topic}>{topics.find((x) => x.id === topic)?.title[locale] ?? topic}</li>
            ))}
          </ul>
        ) : (
          <p>{t("nothingDue")}</p>
        )}
        <p>
          <Link href="/backlog">{t("toBacklog", { count: backlog.length })}</Link>
        </p>
      </section>

      {done.length > 0 && (
        <section className="panel question" aria-labelledby="recent-title">
          <h2 id="recent-title">{t("recent")}</h2>
          <ol className="history">
            {done.map((r) => (
              <li key={r.id}>
                {r.imported ? (
                  <span>{title(r.level)}</span>
                ) : (
                  <Link href={`/round/${r.id}`}>
                    {title(r.level) ?? t(r.mode === "interview" ? "interview" : "randomRound")}, {format.dateTime(r.submittedAt!, { dateStyle: "medium" })}
                  </Link>
                )}
                <span>
                  {r.mode === "interview" ? t(r.score ? "passed" : "failed") : t("score", { score: r.score ?? 0 })}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}
