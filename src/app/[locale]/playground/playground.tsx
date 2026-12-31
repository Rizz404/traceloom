"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { CodeStepper } from "@/components/code-stepper";
import { SubmitHint, submitKeys, useSubmitKey } from "@/components/shortcuts";
import type { Language } from "@/engine/language";
import type { Program, Ran } from "./worker";

const CodeEditor = dynamic(() => import("@/components/code-editor"), { ssr: false, loading: () => <div className="editor" /> });

const examples: Record<Language, string> = {
  typescript: `const numbers = [3, 1, 2];
let total = 0;
for (const n of numbers) {
  if (n === 1) continue;
  total += n;
}
console.log(total);`,
  python: `numbers = [3, 1, 2]
total = 0
for n in numbers:
    if n == 1:
        continue
    total += n
print(total)`,
  java: `void main() {
    int[] numbers = {3, 1, 2};
    int total = 0;
    for (int n : numbers) {
        if (n == 1) continue;
        total += n;
    }
    IO.println(total);
}`,
  go: `package main

import "fmt"

func main() {
	numbers := []int{3, 1, 2}
	total := 0
	for _, n := range numbers {
		if n == 1 {
			continue
		}
		total += n
	}
	fmt.Println(total)
}`,
};
const TIME_LIMIT = 8000;

export function Playground({ language }: { language: Language }) {
  const t = useTranslations("playground");
  const [code, setCode] = useState(examples[language]);
  const [ran, setRan] = useState<Ran & { code: string; id: number }>();
  const [phase, setPhase] = useState<"idle" | "running" | "failed">("idle");
  const stop = useRef<() => void>(undefined);
  const runs = useRef(0);

  useEffect(() => () => stop.current?.(), []);

  function start() {
    stop.current?.();
    setPhase("running");
    setRan(undefined);
    // A worker keeps slow code away from the page, and can be stopped at any moment.
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    const end = (next: "idle" | "failed") => {
      stop.current?.();
      setPhase(next);
    };
    const timer = setTimeout(() => end("failed"), TIME_LIMIT);
    stop.current = () => {
      clearTimeout(timer);
      worker.terminate();
    };
    worker.onmessage = ({ data }: MessageEvent<Ran>) => {
      setRan({ ...data, code, id: ++runs.current });
      end("idle");
    };
    worker.onerror = () => end("failed");
    worker.postMessage({ code, language } satisfies Program);
  }

  useSubmitKey(phase === "running" ? undefined : start);

  return (
    <>
      <section className="question">
        <p className="field" id="playground-code">{t("code")}</p>
        <CodeEditor language={language} value={code} labelledBy="playground-code" onChange={setCode} />
        <p className="quiet">{t(`limits.${language}`)}</p>
        <div className="actions">
          <button type="button" className="primary" {...submitKeys} disabled={phase === "running"} onClick={start}>
            {phase === "running" ? t("running") : t("run")}
          </button>
          <SubmitHint />
          <p role="alert">{phase === "failed" && t("failed")}</p>
        </div>
      </section>
      {ran && (
        <section className="question" aria-labelledby="ran-title">
          <h2 id="ran-title">{t("result")}</h2>
          {ran.error && (
            <p className="notice" role="alert">
              {ran.error.line ? t("errorAt", { line: ran.error.line, message: ran.error.message }) : ran.error.message}
            </p>
          )}
          <h3>{t("output")}</h3>
          <pre className="mono">{ran.output.join("\n") || t("noOutput")}</pre>
          <CodeStepper key={ran.id} code={ran.code} visits={ran.visits} />
          {ran.cut && <p className="quiet">{t("cut", { steps: ran.visits.length })}</p>}
        </section>
      )}
    </>
  );
}
