import { hasLocale } from "next-intl";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { run, stateAt } from "@/engine";
import { linePath } from "@/engine/path";
import { contentLanguages, languageNames } from "@/content/languages";
import { levels, phases } from "@/content/roadmap";
import { Link, redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { currentUser } from "@/lib/auth";
import { signIn } from "./actions";
import { Demo } from "./demo";
import { demoCode, demoGuesses } from "./demo-program";
import { SortBlocks } from "./sort-blocks";

const trace = run(demoCode);
const program = linePath(trace).map(({ line, step }) => {
  const { scopes, output } = stateAt(trace, step);
  const variables = scopes.flatMap((s) =>
    s.bindings.map((b): [string, string] => [b.name, String(b.value)]),
  );
  return { line, variables, output };
});
const lines = (code: string) => linePath(run(code)).map((v) => v.line);
const guesses = {
  stops: lines(demoGuesses.stops),
  skips: lines(demoGuesses.skips),
  ignored: lines(demoGuesses.ignored),
};

/** The numbers printed inside the loop: what the program prints, and what one wrong guess expects. */
const printed = {
  program: trace.output.slice(0, 3),
  learner: run(demoGuesses.ignored).output.slice(0, 3),
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  if (await currentUser()) return redirect({ href: "/dashboard", locale });
  const [t, roadmap, demo, format] = await Promise.all([
    getTranslations("home"),
    getTranslations("roadmap"),
    getTranslations("demo"),
    getFormatter(),
  ]);
  const languages = format.list(contentLanguages.map((l) => languageNames[l]), { type: "disjunction" });
  const art = {
    read: <p>{[5, 2, 4].map((n) => <i key={n}>{n}</i>)} xs[1] = 2</p>,
    guess: <><p>total += i;</p><p>total = <i className="guess">?</i></p></>,
    compare: (["program", "learner"] as const).map((who) => (
      <p key={who}>
        <span>{demo(who)}</span>
        {printed[who].map((text, i) => (
          <i key={i} className={who === "learner" && text !== printed.program[i] ? "guess" : undefined}>{text}</i>
        ))}
      </p>
    )),
  };
  return (
    <main className="stage-page">
      <div className="band hero">
        <div className="wrap">
          <div className="say">
            <h1>{t("title")}</h1>
            <p>{t("intro")}</p>
            <div className="actions">
              <a className="button primary" href="#demo">{t("tryDemo")}</a>
              <form action={signIn}>
                <button type="submit">{roadmap("signIn")}</button>
              </form>
            </div>
            <p className="quiet">{t("free")}</p>
          </div>
          <SortBlocks />
        </div>
      </div>
      <section className="wrap" aria-labelledby="how-title">
        <h2 id="how-title">{t("howTitle")}</h2>
        <ol className="how">
          {(["read", "guess", "compare"] as const).map((step) => (
            <li key={step}>
              <div>
                <h3>{t(`how.${step}.title`)}</h3>
                <p>{t(`how.${step}.text`)}</p>
              </div>
              <div className="step" aria-hidden="true">{art[step]}</div>
            </li>
          ))}
        </ol>
      </section>
      <section className="who" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title">{t("whoTitle")}</h2>
          <div>
            <p className="prose">{t("who")}</p>
            <p className="prose">
              {t("content", { phases: phases.length, levels: levels.length, languages })} <Link href="/roadmap">{t("toRoadmap")}</Link>
            </p>
          </div>
        </div>
      </section>
      <Demo code={demoCode} program={program} guesses={guesses} />
      <section className="save" aria-labelledby="save-title">
        <div className="wrap">
          <h2 id="save-title">{t("save")}</h2>
          <form action={signIn}>
            <button type="submit" className="primary">{roadmap("signIn")}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
