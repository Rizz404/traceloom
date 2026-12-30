import { and, asc, eq, isNull, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type { Question } from "@/content/types";
import type * as schema from "@/db/schema";
import { type InterviewNotes, levelProgress, round, roundQuestion } from "@/db/schema";
import { type Answer, type Grade, grade, roundScore, type Task } from "@/grading";
import { missingTrace } from "@/grading/answer";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
type Mode = typeof round.$inferSelect.mode;

export class RoundError extends Error {
  constructor(readonly code: "not-found" | "already-submitted" | "wrong-answer-type" | "trace-missing") {
    super(code);
  }
}

const emptyAnswers: Record<Answer["type"], Answer> = {
  choice: { type: "choice", picked: [] },
  output: { type: "output", text: "" },
  trace: { type: "trace", values: [] },
  complexity: { type: "complexity", count: "", formula: "", growth: null },
  code: { type: "code", code: "" },
};

const openRound = (userId: string, mode: Mode, level: string | null) =>
  and(
    eq(round.userId, userId),
    eq(round.mode, mode),
    level === null ? isNull(round.level) : eq(round.level, level),
    isNull(round.submittedAt),
  );

export async function openRoundId(
  db: Db,
  userId: string,
  mode: Mode,
  level: string | null = null,
): Promise<string | undefined> {
  const [open] = await db.select({ id: round.id }).from(round).where(openRound(userId, mode, level));
  return open?.id;
}

/** Returns the open round of this mode and level, or starts one with the given questions. */
export async function startRound(
  db: Db,
  userId: string,
  start: { mode: Mode; level: string | null; questions: Question[]; repeated?: boolean; minutes?: number },
): Promise<string> {
  const { mode, level, questions, repeated, minutes } = start;
  const size = mode === "interview" ? 1 : 3;
  if (questions.length !== size || new Set(questions.map((q) => q.id)).size !== size)
    throw new Error(`This round needs ${size} different questions`);
  return db.transaction(async (tx) => {
    const id = crypto.randomUUID();
    const [created] = await tx
      .insert(round)
      .values({ id, userId, mode, level, repeated, minutes })
      .onConflictDoNothing()
      .returning();
    if (!created) {
      const open = await openRoundId(tx, userId, mode, level);
      if (!open) throw new RoundError("already-submitted");
      return open;
    }
    await tx
      .insert(roundQuestion)
      .values(questions.map((question, position) => ({ roundId: id, position, question })));
    if (mode === "continue" && level)
      await tx
        .insert(levelProgress)
        .values({ userId, level, status: "AKTIF" })
        .onConflictDoUpdate({
          target: [levelProgress.userId, levelProgress.level],
          set: { status: "AKTIF" },
          setWhere: eq(levelProgress.status, "BELUM"),
        });
    return id;
  });
}

/** A round with its questions in order, or null when it is not the learner's own. */
export async function loadRound(db: Db, userId: string, roundId: string) {
  const [owned] = await db
    .select()
    .from(round)
    .where(and(eq(round.id, roundId), eq(round.userId, userId)));
  if (!owned) return null;
  const questions = await db
    .select()
    .from(roundQuestion)
    .where(eq(roundQuestion.roundId, roundId))
    .orderBy(asc(roundQuestion.position));
  return { round: owned, questions };
}

export type DraftResult =
  | { saved: true; revision: number }
  /** Another device saved first; the learner chooses which answer to keep. */
  | { saved: false; revision: number; answer: Answer | null };

export async function saveDraft(
  db: Db,
  userId: string,
  draft: { roundId: string; position: number; revision: number; answer: Answer },
): Promise<DraftResult> {
  return db.transaction(async (tx) => {
    // The lock keeps a submission from grading while the draft changes.
    const owned = await lockRound(tx, userId, draft.roundId);
    if (owned.submittedAt) throw new RoundError("already-submitted");
    const where = and(
      eq(roundQuestion.roundId, draft.roundId),
      eq(roundQuestion.position, draft.position),
    );
    const [current] = await tx.select().from(roundQuestion).where(where);
    if (!current) throw new RoundError("not-found");
    if (current.question.task.type !== draft.answer.type) throw new RoundError("wrong-answer-type");
    if (current.revision !== draft.revision)
      return { saved: false, revision: current.revision, answer: current.answer };
    const revision = current.revision + 1;
    await tx.update(roundQuestion).set({ answer: draft.answer, revision }).where(where);
    return { saved: true, revision };
  });
}

/**
 * Stores what the learner writes during an interview.
 * shortcut: the last device to save wins, add a revision like drafts have when people interview on two devices
 */
export async function saveNotes(db: Db, userId: string, roundId: string, notes: InterviewNotes): Promise<void> {
  await db.transaction(async (tx) => {
    const owned = await lockRound(tx, userId, roundId);
    if (owned.submittedAt) throw new RoundError("already-submitted");
    if (owned.mode !== "interview") throw new RoundError("not-found");
    await tx.update(round).set({ notes }).where(eq(round.id, roundId));
  });
}

/**
 * Grades a round once. Sending it again returns the first result.
 * The app passes `gradeInWorker`, so learner code never blocks the server.
 */
export async function submitRound(
  db: Db,
  userId: string,
  roundId: string,
  gradeAll: (items: { task: Task; answer: Answer }[]) => Grade[] | Promise<Grade[]> = (items) =>
    items.map(({ task, answer }) => grade(task, answer)),
): Promise<{ score: number; grades: Grade[] }> {
  return db.transaction(async (tx) => {
    const owned = await lockRound(tx, userId, roundId);
    const questions = await tx
      .select()
      .from(roundQuestion)
      .where(eq(roundQuestion.roundId, roundId))
      .orderBy(asc(roundQuestion.position));
    if (owned.submittedAt) return { score: owned.score!, grades: questions.map((q) => q.result!) };
    if (questions.some(({ question, answer }) => missingTrace(question.task, answer))) throw new RoundError("trace-missing");

    const grades = await gradeAll(
      questions.map(({ question: { task }, answer }) => ({ task, answer: answer ?? emptyAnswers[task.type] })),
    );
    for (const [i, { position }] of questions.entries())
      await tx
        .update(roundQuestion)
        .set({ result: grades[i] })
        .where(and(eq(roundQuestion.roundId, roundId), eq(roundQuestion.position, position)));
    const score = roundScore(grades);
    await tx.update(round).set({ score, submittedAt: sql`now()` }).where(eq(round.id, roundId));
    if (owned.mode === "continue" && owned.level && score === 3)
      await setStatus(tx, userId, owned.level, "LULUS");
    return { score, grades };
  });
}

/** Records the learner's own decision. A passed level stays passed, and scores never change. */
export async function decideLevel(
  db: Db,
  userId: string,
  level: string,
  status: "DILANJUTKAN" | "DITUNDA" | "SKIP",
): Promise<void> {
  await db
    .insert(levelProgress)
    .values({ userId, level, status })
    .onConflictDoUpdate({
      target: [levelProgress.userId, levelProgress.level],
      set: { status, updatedAt: sql`now()` },
      setWhere: sql`${levelProgress.status} <> 'LULUS'`,
    });
}

async function setStatus(db: Db, userId: string, level: string, status: "LULUS") {
  await db
    .insert(levelProgress)
    .values({ userId, level, status })
    .onConflictDoUpdate({
      target: [levelProgress.userId, levelProgress.level],
      set: { status, updatedAt: sql`now()` },
    });
}

async function lockRound(tx: Db, userId: string, roundId: string) {
  const [owned] = await tx
    .select()
    .from(round)
    .where(and(eq(round.id, roundId), eq(round.userId, userId)))
    .for("update");
  if (!owned) throw new RoundError("not-found");
  return owned;
}
