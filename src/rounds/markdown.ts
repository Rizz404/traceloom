import { phases } from "@/content/roadmap";
import { type Backup, summarize } from "./backup";

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** A readable summary to hand to another AI session. Open rounds are listed without their answers. */
export function toMarkdown(backup: Backup, locale: "id" | "en", t: Translate): string {
  const levels = phases.flatMap((p) => p.topics.flatMap((topic) => topic.levels.map((l) => ({ ...l, topic: topic.title[locale] }))));
  const roundName = (r: Backup["rounds"][number]) => (r.mode === "interview" ? t("interview.title") : nameOf(r.level));
  const nameOf = (id: string | null) => {
    const level = levels.find((l) => l.id === id);
    return level ? `${level.topic}: ${level.title[locale]}` : t("markdown.mixed");
  };
  const done = backup.rounds
    .filter((r) => r.submittedAt !== null)
    .sort((a, b) => a.submittedAt!.localeCompare(b.submittedAt!));
  const score = done.reduce((sum, r) => sum + (r.score ?? 0), 0);

  const lines = [`# ${t("markdown.title")}`, "", t("markdown.total", { rounds: done.length, score, questions: summarize(backup).questions })];

  lines.push("", `## ${t("markdown.levels")}`, "");
  for (const { id } of levels) {
    const status = backup.levels.find((l) => l.level === id)?.status;
    if (!status || status === "BELUM") continue;
    const scores = done.filter((r) => r.mode === "continue" && r.level === id).map((r) => `${r.score}/3`);
    lines.push(`- ${nameOf(id)}: ${t(`roadmap.status.${status}`)}${scores.length ? ` (${scores.join(", ")})` : ""}`);
  }

  const open = backup.rounds.filter((r) => r.submittedAt === null);
  if (open.length) lines.push("", `## ${t("markdown.open")}`, "", ...open.map((r) => `- ${roundName(r)}`));

  if (backup.backlog.length) {
    lines.push("", `## ${t("backlog.title")}`, "");
    for (const { topic, priority } of backup.backlog) {
      const title = phases.flatMap((p) => p.topics).find((x) => x.id === topic)?.title[locale] ?? topic;
      lines.push(`- ${title} (${t(`backlog.${priority}`)})`);
    }
  }

  const mistakes = new Map<string, number>();
  for (const { question, result } of done.flatMap((r) => r.questions))
    for (const label of result?.labels ?? []) {
      const key = `${nameOf(question.level)}: ${t(`mistake.${label}`)}`;
      mistakes.set(key, (mistakes.get(key) ?? 0) + 1);
    }
  if (mistakes.size) {
    lines.push("", `## ${t("markdown.mistakes")}`, "");
    for (const [key, times] of [...mistakes].sort((a, b) => b[1] - a[1])) lines.push(`- ${key} (${times}x)`);
  }
  return `${lines.join("\n")}\n`;
}
