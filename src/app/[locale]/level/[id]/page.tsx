import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CodeStepper } from "@/components/code-stepper";
import { LanguageSelect } from "@/components/language-select";
import { LevelNav, levelAfter } from "@/components/level-nav";
import { NextLevel } from "@/components/next-level";
import { Prose } from "@/components/prose";
import { filled, ScoreBlocks } from "@/components/score-blocks";
import { questionsOf } from "@/content";
import { lessonOf } from "@/content/lessons";
import { levels } from "@/content/roadmap";
import { db } from "@/db";
import { visitsOf } from "@/engine/visits";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { currentLanguage } from "@/lib/language";
import { progressOf } from "@/rounds/progress";
import { decide, signIn, startLevel } from "../../actions";

type Props = { params: Promise<{ id: string }> };

async function findLevel(params: Props["params"]) {
  const { id } = await params;
  return levels.find((l) => l.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await findLevel(params)).title[await getLocale()] };
}

export default async function LevelPage({ params }: Props) {
  const level = await findLevel(params);
  const [t, format, locale, user, language] = await Promise.all([
    getTranslations("level"),
    getFormatter(),
    getLocale(),
    currentUser(),
    currentLanguage(),
  ]);
  const history = user ? (await progressOf(db, user.id)).get(level.id) : undefined;
  const rounds = history?.rounds ?? [];
  const status = history?.status ?? "BELUM";
  const available = questionsOf(level.id, language).length >= 3;
  const sections = lessonOf(level.id, language)?.sections ?? [];

  // A passed level leads on to the next one; another round stays possible.
  const next = status === "LULUS" ? levelAfter(level.id) : undefined;

  const start = !available ? (
    <p className="actions">{t("planned")}</p>
  ) : user ? (
    <form className="actions" action={startLevel.bind(null, level.id)}>
      {next && <NextLevel href={`/level/${next.id}`}>{t("goOn", { level: next.title[locale] })}</NextLevel>}
      <button type="submit" className={next ? undefined : "primary"}>{rounds.length ? t("again") : t("start")}</button>
    </form>
  ) : (
    <form className="actions" action={signIn}>
      <button type="submit" className="primary">{t("signIn")}</button>
    </form>
  );

  return (
    <main>
      <div className="page-head band">
        <p className="back">
          <Link href="/roadmap">{t("back")}</Link>
        </p>
        <h1>{level.title[locale]}</h1>
        <p>{t("intro")}</p>
        <label className="field language">
          {t("language")}
          <LanguageSelect language={language} />
        </label>
        {start}
      </div>

      {sections.length > 0 && (
        <details className="lesson" open={rounds.length === 0}>
          <summary>{t("lesson")}</summary>
          <div className="with-index">
            <nav className="index" aria-label={t("contents")}>
              <ol>
                {sections.map(({ title }, i) => (
                  <li key={title.en}>
                    <a href={`#lesson-${i + 1}`}>{title[locale]}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div>
              {sections.map(({ title, body, code }, i) => (
                <section key={title.en}>
                  <h2 id={`lesson-${i + 1}`}>{title[locale]}</h2>
                  <Prose text={body[locale]} />
                  {code && <CodeStepper code={code} visits={visitsOf(code, language)} />}
                </section>
              ))}
              {start}
            </div>
          </div>
        </details>
      )}

      {rounds.length > 0 && (
        <section className="question" aria-labelledby="history-title">
          <h2 id="history-title">{t("history")}</h2>
          <ol className="history">
            {rounds.map((r) => (
              <li key={r.id}>
                {r.imported ? (
                  <span>{t("imported")}</span>
                ) : (
                  <Link href={`/round/${r.id}`}>{format.dateTime(r.submittedAt, { dateStyle: "medium", timeStyle: "short" })}</Link>
                )}
                <span>
                  <ScoreBlocks results={filled(r.score)} />
                  {t("score", { score: r.score })}
                  {r.repeated && `, ${t("repeated")}`}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {user && status !== "LULUS" && (
        <form className="actions" action={decide.bind(null, level.id)}>
          <p>{t("decide")}</p>
          <button type="submit" name="status" value="DILANJUTKAN">{t("moveOn")}</button>
          <button type="submit" name="status" value="DITUNDA">{t("postpone")}</button>
          <button type="submit" name="status" value="SKIP">{t("skip")}</button>
        </form>
      )}
      <LevelNav id={level.id} />
    </main>
  );
}
