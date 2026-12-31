import { and, eq, isNotNull, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type { Question } from "@/content/types";
import { variantOf } from "@/content/vary";
import type * as schema from "@/db/schema";
import { round, roundQuestion } from "@/db/schema";

/** Enough for every question of a level, and few enough to compare all combinations. */
const MAX_CANDIDATES = 15;

const keyOf = (ids: string[]) => ids.toSorted().join(" ");

function combinations<T>(items: T[], size: number): T[][] {
  if (size === 0) return [[]];
  return items.flatMap((item, i) => combinations(items.slice(i + 1), size - 1).map((rest) => [item, ...rest]));
}

function tally(keys: string[]): (key: string) => number {
  const times = new Map<string, number>();
  for (const key of keys) times.set(key, (times.get(key) ?? 0) + 1);
  return (key) => times.get(key) ?? 0;
}

/**
 * Takes the combination of questions that was played least often, normally never. Among those, questions the
 * learner has submitted least often come first, then the order of the pool, which `randomPool` shuffles.
 * Null when the pool is too small.
 */
export function pickQuestions(
  pool: Question[],
  played: string[][],
  size = 3,
): { questions: Question[]; repeated: boolean } | null {
  if (pool.length < size) return null;
  const seen = tally(played.flat());
  const rounds = tally(played.map(keyOf));
  const candidates = pool.toSorted((a, b) => seen(a.id) - seen(b.id)).slice(0, MAX_CANDIDATES);
  const [{ picked }] = combinations(candidates, size)
    .map((picked) => ({
      picked,
      rounds: rounds(keyOf(picked.map((q) => q.id))),
      seen: picked.reduce((sum, q) => sum + seen(q.id), 0),
    }))
    .sort((a, b) => a.rounds - b.rounds || a.seen - b.seen);
  return { questions: picked.map((q) => variantOf(q)), repeated: picked.some((q) => seen(q.id) > 0) };
}

/** The question ids of every round the learner has submitted. */
export async function playedRounds(
  db: PgDatabase<PgQueryResultHKT, typeof schema>,
  userId: string,
): Promise<string[][]> {
  const rows = await db
    .select({ ids: sql<string[]>`json_agg(${roundQuestion.question}->>'id')` })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(and(eq(round.userId, userId), isNotNull(round.submittedAt)))
    .groupBy(roundQuestion.roundId);
  return rows.map((r) => r.ids);
}
