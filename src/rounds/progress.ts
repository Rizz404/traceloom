import { and, asc, desc, eq, isNotNull, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { levels } from "@/content/roadmap";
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

/** The level in progress, or the first one not started yet, among levels that have questions. */
export function nextLevel(
  progress: Map<string, Pick<LevelHistory, "status">>,
  available: (level: string) => boolean,
): string | undefined {
  const ids = levels.map((l) => l.id).filter(available);
  const status = (id: string) => progress.get(id)?.status ?? "BELUM";
  return ids.find((id) => status(id) === "AKTIF") ?? ids.find((id) => status(id) === "BELUM");
}

/** Open rounds first, then the latest submitted ones. */
export const recentRounds = (db: Db, userId: string) =>
  db
    .select()
    .from(round)
    .where(eq(round.userId, userId))
    .orderBy(sql`${round.submittedAt} desc nulls first`, desc(round.createdAt))
    .limit(50);

/**
 * Every submitted question of every mode, newest first.
 * shortcut: loads and filters the whole history in memory, move to SQL when someone passes 1000 rounds
 */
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
    .orderBy(desc(round.submittedAt), asc(roundQuestion.position));