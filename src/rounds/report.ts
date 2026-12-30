import { and, desc, eq, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type * as schema from "@/db/schema";
import { account, contentReport, round, roundQuestion } from "@/db/schema";
import { RoundError } from ".";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

export const reportReasons = ["key", "wording", "translation", "other"] as const;
export type ReportReason = (typeof reportReasons)[number];

/** Reports a question from one of the learner's own rounds. Reporting it again replaces the first report. */
export async function reportQuestion(
  db: Db,
  userId: string,
  { roundId, position, reason, message }: { roundId: string; position: number; reason: ReportReason; message: string },
): Promise<void> {
  const [found] = await db
    .select({ question: roundQuestion.question })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(and(eq(round.userId, userId), eq(round.id, roundId), eq(roundQuestion.position, position)));
  if (!found) throw new RoundError("not-found");
  const { id: questionId, version } = found.question;
  await db
    .insert(contentReport)
    .values({ userId, questionId, version, reason, message })
    .onConflictDoUpdate({
      target: [contentReport.userId, contentReport.questionId, contentReport.version],
      set: { reason, message, closed: false, createdAt: sql`now()` },
    });
}

/** Open reports first, newest first. Never includes who sent them. */
export const reportsOf = (db: Db) =>
  db
    .select({
      questionId: contentReport.questionId,
      version: contentReport.version,
      reason: contentReport.reason,
      message: contentReport.message,
      closed: contentReport.closed,
      createdAt: contentReport.createdAt,
      id: contentReport.id,
    })
    .from(contentReport)
    .orderBy(contentReport.closed, desc(contentReport.createdAt))
    .limit(200);

export const closeReport = (db: Db, id: number, closed: boolean) =>
  db.update(contentReport).set({ closed }).where(eq(contentReport.id, id));

/** The owner is the GitHub account whose numeric id is in ADMIN_GITHUB_ID. Without it nobody is. */
export async function isAdmin(db: Db, userId: string, adminId = process.env.ADMIN_GITHUB_ID): Promise<boolean> {
  if (!adminId) return false;
  const [own] = await db
    .select({ id: account.id })
    .from(account)
    .where(and(eq(account.userId, userId), eq(account.providerId, "github"), eq(account.accountId, adminId)));
  return Boolean(own);
}
