import { and, count, eq, isNotNull, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type { Question } from "@/content/types";
import type * as schema from "@/db/schema";
import { round, roundQuestion } from "@/db/schema";

/**
 * Takes the questions the learner has submitted least often, in the order of the pool.
 * Null when the pool is too small.
 */
export function pickQuestions(
  pool: Question[],
  timesSeen: Map<string, number>,
  size = 3,
): { questions: Question[]; repeated: boolean } | null {
  if (pool.length < size) return null;
  const seen = (q: Question) => timesSeen.get(q.id) ?? 0;
  const questions = pool.toSorted((a, b) => seen(a) - seen(b)).slice(0, size);
  return { questions, repeated: questions.some((q) => seen(q) > 0) };
}

/** How often the learner has submitted each question, by question id. */
export async function timesSeen(
  db: PgDatabase<PgQueryResultHKT, typeof schema>,
  userId: string,
): Promise<Map<string, number>> {
  const id = sql<string>`${roundQuestion.question}->>'id'`;
  const rows = await db
    .select({ id, times: count() })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(and(eq(round.userId, userId), isNotNull(round.submittedAt)))
    .groupBy(id);
  return new Map(rows.map((r) => [r.id, r.times]));
}
