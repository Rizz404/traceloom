import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { run, stateAt } from "@/engine";
import { linePath } from "@/engine/path";
import { levels, phases } from "@/content/roadmap";
import { Link, redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { currentUser } from "@/lib/auth";
import { signIn } from "./actions";
import { Demo } from "./demo";
import { demoCode, demoGuesses } from "./demo-program";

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

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  if (await currentUser()) return redirect({ href: "/dashboard", locale });
  const [t, roadmap] = await Promise.all([getTranslations("home"), getTranslations("roadmap")]);
  return (
    <main className="stage-page">
      <div className="wrap">
        <div className="upcoming">
          <h1>{t("title")}</h1>
          <p className="why">{t("intro")}</p>
          <div className="actions">
            <form action={signIn}>
              <button type="submit" className="primary">{roadmap("signIn")}</button>
            </form>
            <a className="button" href="#demo">{t("tryDemo")}</a>
          </div>
          <p className="quiet">{t("free")}</p>
        </div>
        <section aria-labelledby="how-title">
          <h2 id="how-title">{t("howTitle")}</h2>
          <ol className="how">
            {(["read", "guess", "compare"] as const).map((step) => (
              <li key={step}>
                <h3>{t(`how.${step}.title`)}</h3>
                <p>{t(`how.${step}.text`)}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="question" aria-labelledby="who-title">
          <h2 id="who-title">{t("whoTitle")}</h2>
          <p className="prose">{t("who")}</p>
          <p className="prose">
            {t("content", { phases: phases.length, levels: levels.length })} <Link href="/roadmap">{t("toRoadmap")}</Link>
          </p>
        </section>
      </div>
      <Demo code={demoCode} program={program} guesses={guesses} />
    </main>
  );
}
