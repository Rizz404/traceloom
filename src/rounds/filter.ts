import { levels, phases } from "@/content/roadmap";
import { type MistakeLabel, mistakeLabels } from "@/grading/labels";
import { topicOf } from "./backlog";
import type { historyOf } from "./progress";
import { taskTypes } from "./random";

type Item = Pick<Awaited<ReturnType<typeof historyOf>>[number], "mode" | "submittedAt" | "question" | "result">;

export interface HistoryFilter {
  text: string;
  mode?: Item["mode"];
  phase?: number;
  topic?: string;
  type?: Item["question"]["task"]["type"];
  result?: "correct" | "wrong";
  label?: MistakeLabel;
  /** Days as `YYYY-MM-DD`, both included. */
  from?: string;
  to?: string;
}

const topics = phases.flatMap((p) => p.topics.map((t) => ({ id: t.id, phase: p.number })));
const isDay = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Reads the filter from an address. Unknown values are ignored. */
export function parseHistoryFilter(get: (name: string) => unknown): HistoryFilter {
  const [text, from, to] = [get("text"), get("from"), get("to")];
  return {
    text: typeof text === "string" ? text.trim().slice(0, 100) : "",
    mode: (["continue", "random", "interview"] as const).find((m) => m === get("mode")),
    phase: phases.find((p) => String(p.number) === get("phase"))?.number,
    topic: topics.find((t) => t.id === get("topic"))?.id,
    type: taskTypes.find((t) => t === get("type")),
    result: (["correct", "wrong"] as const).find((r) => r === get("result")),
    label: mistakeLabels.find((l) => l === get("label")),
    from: isDay(from) ? from : undefined,
    to: isDay(to) ? to : undefined,
  };
}

const dayOf = (date: Date) => date.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

export function filterHistory<T extends Item>(items: T[], f: HistoryFilter): T[] {
  const needle = f.text.toLowerCase();
  return items.filter(({ mode, submittedAt, question, result }) => {
    const topic = topicOf(question.level);
    const day = dayOf(submittedAt!);
    const title = levels.find((l) => l.id === question.level)?.title;
    const code = question.code ?? ("code" in question.task ? question.task.code : "");
    return (
      (!f.mode || mode === f.mode) &&
      (!f.phase || topics.find((t) => t.id === topic)?.phase === f.phase) &&
      (!f.topic || topic === f.topic) &&
      (!f.type || question.task.type === f.type) &&
      (!f.result || Boolean(result?.correct) === (f.result === "correct")) &&
      (!f.label || Boolean(result?.labels?.includes(f.label))) &&
      (!f.from || day >= f.from) &&
      (!f.to || day <= f.to) &&
      (!needle ||
        [title?.id, title?.en, question.prompt.id, question.prompt.en, code].some((t) => t?.toLowerCase().includes(needle)))
    );
  });
}
