import { and, eq, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { phases } from "@/content/roadmap";
import type * as schema from "@/db/schema";
import { backlogItem } from "@/db/schema";
import type { MistakeLabel } from "@/grading/labels";
import type { historyOf } from "./progress";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
export type BacklogItem = typeof backlogItem.$inferSelect;
export type Priority = BacklogItem["priority"];

const DAY = 86_400_000;
const REVIEW_DAYS = [1, 3, 7, 14];

const topicOfLevel = new Map(phases.flatMap((p) => p.topics.flatMap((t) => t.levels.map((l) => [l.id, t.id] as const))));
export const topicOf = (level: string): string | undefined => topicOfLevel.get(level);

/** The parts of a submitted question that the backlog looks at. */
export type Played = Pick<Awaited<ReturnType<typeof historyOf>>[number], "roundId" | "submittedAt" | "result"> & {
  question: { level: string };
};

interface PlayedRound {
  at: Date;
  questions: { topic: string | undefined; correct: boolean; labels: MistakeLabel[] }[];
}

/** Groups submitted questions into rounds, oldest first. */
function roundsOf(history: Played[]): PlayedRound[] {
  const rounds = new Map<string, PlayedRound>();
  for (const { roundId, submittedAt, question, result } of history) {
    const round = rounds.get(roundId) ?? { at: submittedAt!, questions: [] };
    round.questions.push({
      topic: topicOf(question.level),
      correct: Boolean(result?.correct),
      labels: result?.labels ?? [],
    });
    rounds.set(roundId, round);
  }
  return [...rounds.values()].sort((a, b) => a.at.getTime() - b.at.getTime());
}

/** Topics where one label came up in two of the last five rounds and that are not in the backlog yet. */
export function suggestTopics(history: Played[], items: Pick<BacklogItem, "topic">[]): { topic: string; label: MistakeLabel }[] {
  const seen = new Map<string, { topic: string; label: MistakeLabel; rounds: Set<PlayedRound> }>();
  for (const round of roundsOf(history).slice(-5))
    for (const { topic, labels } of round.questions)
      for (const label of topic ? labels : []) {
        const key = `${topic} ${label}`;
        const entry = seen.get(key) ?? { topic: topic!, label, rounds: new Set() };
        entry.rounds.add(round);
        seen.set(key, entry);
      }
  const known = new Set(items.map((i) => i.topic));
  return [...seen.values()]
    .filter(({ topic, rounds }) => rounds.size >= 2 && !known.has(topic))
    .map(({ topic, label }) => ({ topic, label }));
}

const day = (date: Date) => date.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

/** When a topic is due for review, and whether two perfect rounds on different days suggest removing it. */
export function reviewOf(item: Pick<BacklogItem, "topic" | "createdAt">, history: Played[]): { due: Date; ready: boolean } {
  let stage = 0;
  let due = new Date(item.createdAt.getTime() + DAY);
  const perfectDays = new Set<string>();
  for (const { at, questions } of roundsOf(history)) {
    const own = questions.filter((q) => q.topic === item.topic);
    if (!own.length || at <= item.createdAt) continue;
    if (own.some((q) => !q.correct)) stage = 0;
    else {
      // An interview has one question, which is not a perfect round.
      if (own.length === 3) perfectDays.add(day(at));
      // Practice before the due date does not push the review further away.
      if (at < due) continue;
      stage = Math.min(stage + 1, REVIEW_DAYS.length - 1);
    }
    due = new Date(at.getTime() + REVIEW_DAYS[stage] * DAY);
  }
  return { due, ready: perfectDays.size >= 2 };
}

export const backlogOf = (db: Db, userId: string): Promise<BacklogItem[]> =>
  db.select().from(backlogItem).where(eq(backlogItem.userId, userId));

/** Adds a topic, or changes its priority without restarting its schedule. */
export async function putInBacklog(db: Db, userId: string, topic: string, priority: Priority): Promise<void> {
  await db
    .insert(backlogItem)
    .values({ userId, topic, priority })
    .onConflictDoUpdate({ target: [backlogItem.userId, backlogItem.topic], set: { priority: sql`excluded.priority` } });
}

export async function removeFromBacklog(db: Db, userId: string, topic: string): Promise<void> {
  await db.delete(backlogItem).where(and(eq(backlogItem.userId, userId), eq(backlogItem.topic, topic)));
}
