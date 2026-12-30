import { and, asc, desc, eq, isNotNull } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type * as schema from "@/db/schema";
import { levelProgress, round, roundQuestion } from "@/db/schema";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
export type LevelStatus = typeof levelProgress.$inferSelect.status;

export interface LevelHistory {
  status: LevelStatus;
  /** Submitted rounds of continue mode, oldest first. */
  rounds: { id: string; score: number; submittedAt: Date; repeated: boolean; imported: boolean }[];
}

/** Status and scores by level. Totals are always derived from rounds, never stored. */
export async function progressOf(db: Db, userId: string): Promise<Map<string, LevelHistory>> {
  const statuses = await db.select().from(levelProgress).where(eq(levelProgress.userId, userId));
  const rounds = await db
    .select()
    .from(round)
    .where(and(eq(round.userId, userId), eq(round.mode, "continue"), isNotNull(round.submittedAt)))
    .orderBy(asc(round.submittedAt));
  const history = new Map<string, LevelHistory>(
    statuses.map((s) => [s.level, { status: s.status, rounds: [] }]),
  );
  for (const { id, level, score, submittedAt, repeated, imported } of rounds)
    if (level) history.get(level)?.rounds.push({ id, score: score!, submittedAt: submittedAt!, repeated, imported });
  return history;
}

/** Every submitted question of every mode, newest first. */
export const historyOf = (db: Db, userId: string) =>
  db
    .select({
      roundId: round.id,
      mode: round.mode,
      submittedAt: round.submittedAt,
      position: roundQuestion.position,
      question: roundQuestion.question,
      result: roundQuestion.result,
    })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(and(eq(round.userId, userId), isNotNull(round.submittedAt)))
    .orderBy(desc(round.submittedAt), asc(roundQuestion.position))
    // shortcut: shows the latest 300 questions, add paging when someone passes 100 rounds
    .limit(300);