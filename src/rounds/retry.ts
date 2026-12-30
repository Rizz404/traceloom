import { and, asc, eq, isNotNull } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type * as schema from "@/db/schema";
import { questionRetry, round, roundQuestion } from "@/db/schema";
import type { Answer, Grade, Task } from "@/grading";
import { missingTrace } from "@/grading/answer";
import type { MistakeLabel } from "@/grading/labels";
import { RoundError } from ".";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

/** A submitted question of the learner's own, or undefined. */
export async function submittedQuestion(db: Db, userId: string, roundId: string, position: number) {
  const [found] = await db
    .select({ question: roundQuestion.question, answer: roundQuestion.answer, result: roundQuestion.result, submittedAt: round.submittedAt })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(
      and(
        eq(round.userId, userId),
        eq(round.id, roundId),
        eq(roundQuestion.position, position),
        isNotNull(round.submittedAt),
      ),
    );
  return found;
}

/** Later attempts at one submitted question, oldest first. */
export const retriesOf = (db: Db, userId: string, roundId: string, position: number) =>
  db
    .select({ id: questionRetry.id, answer: questionRetry.answer, result: questionRetry.result, submittedAt: questionRetry.submittedAt })
    .from(questionRetry)
    .innerJoin(round, eq(round.id, questionRetry.roundId))
    .where(and(eq(round.userId, userId), eq(questionRetry.roundId, roundId), eq(questionRetry.position, position)))
    .orderBy(asc(questionRetry.submittedAt));

/** Grades another attempt. Rounds, scores and levels stay as they are. `id` makes a double click harmless. */
export async function retryQuestion(
  db: Db,
  userId: string,
  { id, roundId, position, answer }: { id: string; roundId: string; position: number; answer: Answer },
  gradeAll: (items: { task: Task; answer: Answer }[]) => Grade[] | Promise<Grade[]>,
): Promise<void> {
  const found = await submittedQuestion(db, userId, roundId, position);
  if (!found) throw new RoundError("not-found");
  const { task } = found.question;
  if (task.type !== answer.type) throw new RoundError("wrong-answer-type");
  if (missingTrace(task, answer)) throw new RoundError("trace-missing");
  const [result] = await gradeAll([{ task, answer }]);
  await db.insert(questionRetry).values({ id, roundId, position, answer, result }).onConflictDoNothing();
}

/** Replaces the mistake labels of a submitted answer with the learner's own choice. */
export async function relabel(
  db: Db,
  userId: string,
  roundId: string,
  position: number,
  labels: MistakeLabel[],
): Promise<void> {
  const found = await submittedQuestion(db, userId, roundId, position);
  if (!found?.result) throw new RoundError("not-found");
  const { labels: _, ...result } = found.result;
  await db
    .update(roundQuestion)
    .set({ result: labels.length ? { ...result, labels } : result })
    .where(and(eq(roundQuestion.roundId, roundId), eq(roundQuestion.position, position)));
}
