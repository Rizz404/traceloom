import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { run, stateAt } from "@/engine";
import { linePath } from "@/engine/path";
import { routing } from "@/i18n/routing";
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
  return <Demo code={demoCode} program={program} guesses={guesses} />;
}
