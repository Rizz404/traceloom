import { asc, eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { z } from "zod";
import { leetcode } from "@/content/leetcode";
import { levels, phases } from "@/content/roadmap";
import type * as schema from "@/db/schema";
import {
  backlogItem,
  leetcodeDone,
  levelProgress,
  levelStatusEnum,
  priorityEnum,
  questionRetry,
  round,
  roundModeEnum,
  roundQuestion,
} from "@/db/schema";
import { languages } from "@/engine/language";
import type { Answer, Grade } from "@/grading";
import { growths, parseAnswer } from "@/grading/answer";
import { mistakeLabels } from "@/grading/labels";

type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

const text = z.string().max(20_000);
const localized = z.object({ id: text, en: text });
const level = z.string().refine((id) => levels.some((l) => l.id === id), "Unknown level");

const checkpoints = z
  .array(z.object({ line: z.int().min(1), visit: z.int().min(1), variables: z.array(text).min(1).max(20) }))
  .min(1)
  .max(50);

const language = z.enum(languages).optional();

const task = z.discriminatedUnion("type", [
  z.object({ type: z.literal("choice"), language, answers: z.array(z.int().min(0)).min(1).max(20) }),
  z.object({
    type: z.literal("output"),
    language,
    code: text,
    checkpoints: checkpoints.optional(),
    traceRequired: z.boolean().optional(),
  }),
  z.object({
    type: z.literal("trace"),
    language,
    code: text,
    checkpoints,
  }),
  z.object({
    type: z.literal("complexity"),
    language,
    code: text,
    call: text,
    n: z.int().min(0).max(100),
    formula: text,
    growth: z.enum(growths),
  }),
  z.object({
    type: z.literal("code"),
    language,
    tests: z.array(z.object({ call: text, expected: text, hidden: z.boolean().optional() })).min(1).max(50),
  }),
]);

const question = z.object({
  id: text,
  version: z.int().min(1),
  level,
  prompt: localized,
  code: text.optional(),
  choices: z.array(z.object({ prompt: localized, options: z.array(localized).min(2).max(10) })).max(20).optional(),
  starter: text.optional(),
  solution: text.optional(),
  explanation: localized,
  task,
});

const answer = z.unknown().transform((value, ctx): Answer | null => {
  if (value === null) return null;
  const parsed = parseAnswer(value);
  if (!parsed) ctx.addIssue({ code: "custom", message: "Invalid answer" });
  return parsed;
});

const result = z.custom<Grade>(
  (v) => z.looseObject({ correct: z.boolean(), parts: z.array(z.looseObject({ correct: z.boolean() })), labels: z.array(z.enum(mistakeLabels)).optional() }).safeParse(v).success,
  "Invalid result",
);

const retry = z.object({
  answer: answer.refine((a) => a !== null, "A retry needs an answer"),
  result,
  submittedAt: z.iso.datetime({ offset: true }),
});

const sizeOf = (r: { mode: string }) => (r.mode === "interview" ? 1 : 3);

const roundSchema = z
  .object({
    mode: z.enum(roundModeEnum.enumValues),
    level: level.nullable(),
    repeated: z.boolean().default(false),
    /** Played before TraceLoom: only the score is known, and the date only gives the order. */
    imported: z.boolean().default(false),
    score: z.int().min(0).max(3).nullable(),
    minutes: z.int().min(1).max(180).nullish(),
    notes: z.object({ clarify: text, approach: text, edgeCases: text, complexity: text }).nullish(),
    startedAt: z.iso.datetime({ offset: true }).optional(),
    submittedAt: z.iso.datetime({ offset: true }).nullable(),
    questions: z.array(z.object({ question, answer, result: result.nullable(), retries: z.array(retry).max(1000).default([]) })),
  })
  .refine((r) => (r.submittedAt === null) === (r.score === null), "A score needs a submission date")
  .refine((r) => r.questions.length === (r.imported ? 0 : sizeOf(r)), "Wrong number of questions in a round")
  .refine((r) => (r.score ?? 0) <= sizeOf(r), "The score is higher than the number of questions")
  .refine((r) => !r.imported || r.submittedAt !== null, "An imported round needs a score")
  .refine((r) => r.questions.every((q) => (q.result === null) === (r.submittedAt === null)), "Results do not fit the round");

const backupSchema = z
  .object({
    format: z.literal("traceloom"),
    version: z.literal(1),
    levels: z.array(z.object({ level, status: z.enum(levelStatusEnum.enumValues) })).max(1000),
    rounds: z.array(roundSchema).max(5000),
    backlog: z
      .array(
        z.object({
          topic: z.string().refine((id) => phases.some((p) => p.topics.some((t) => t.id === id)), "Unknown topic"),
          priority: z.enum(priorityEnum.enumValues),
          createdAt: z.iso.datetime({ offset: true }),
        }),
      )
      .max(100)
      .default([]),
    leetcode: z.array(z.string().refine((s) => leetcode.some((p) => p.slug === s), "Unknown LeetCode problem")).max(500).optional(),
  })
  .refine((b) => new Set(b.backlog.map((i) => i.topic)).size === b.backlog.length, "A backlog topic appears twice")
  .refine((b) => new Set(b.levels.map((l) => l.level)).size === b.levels.length, "A level appears twice")
  .refine((b) => {
    const open = b.rounds.filter((r) => !r.submittedAt).map((r) => `${r.mode} ${r.level}`);
    return new Set(open).size === open.length;
  }, "More than one open round of the same mode and level");

export type Backup = z.infer<typeof backupSchema>;

/** Reads a backup file. Throws a readable message when it is not valid. */
export function parseBackup(json: string): Backup {
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    throw new Error("Not a JSON file");
  }
  const parsed = backupSchema.safeParse(value);
  if (parsed.success) return parsed.data;
  const [issue] = parsed.error.issues;
  throw new Error([issue.path.join("."), issue.message].filter(Boolean).join(": "));
}

export function summarize({ levels, rounds, backlog }: Backup) {
  const done = rounds.filter((r) => r.submittedAt);
  return { levels: levels.length, rounds: done.length, questions: done.reduce((sum, r) => sum + sizeOf(r), 0), open: rounds.length - done.length, backlog: backlog.length };
}

export async function exportBackup(db: Db, userId: string): Promise<Backup> {
  const progress = await db.select().from(levelProgress).where(eq(levelProgress.userId, userId));
  const rounds = await db.select().from(round).where(eq(round.userId, userId)).orderBy(asc(round.createdAt));
  const rows = await db
    .select({ q: roundQuestion })
    .from(roundQuestion)
    .innerJoin(round, eq(round.id, roundQuestion.roundId))
    .where(eq(round.userId, userId))
    .orderBy(asc(roundQuestion.position));
  const backlog = await db.select().from(backlogItem).where(eq(backlogItem.userId, userId));
  const retries = await db
    .select({ r: questionRetry })
    .from(questionRetry)
    .innerJoin(round, eq(round.id, questionRetry.roundId))
    .where(eq(round.userId, userId))
    .orderBy(asc(questionRetry.submittedAt));
  const byQuestion = Map.groupBy(retries, ({ r }) => `${r.roundId} ${r.position}`);
  const solved = await db.select().from(leetcodeDone).where(eq(leetcodeDone.userId, userId)).orderBy(asc(leetcodeDone.slug));
  const byRound = Map.groupBy(rows, ({ q }) => q.roundId);
  return {
    format: "traceloom",
    version: 1,
    levels: progress.map(({ level, status }) => ({ level, status })),
    backlog: backlog.map(({ topic, priority, createdAt }) => ({ topic, priority, createdAt: createdAt.toISOString() })),
    leetcode: solved.map((s) => s.slug),
    rounds: rounds.map(({ id, mode, level, repeated, imported, score, minutes, notes, createdAt, submittedAt }) => ({
      mode,
      level,
      repeated,
      imported,
      score,
      minutes,
      notes,
      startedAt: createdAt.toISOString(),
      submittedAt: submittedAt?.toISOString() ?? null,
      questions: (byRound.get(id) ?? []).map(({ q: { position, question, answer, result } }) => ({
        question,
        answer,
        result,
        retries: (byQuestion.get(`${id} ${position}`) ?? []).map(({ r }) => ({
          answer: r.answer,
          result: r.result,
          submittedAt: r.submittedAt.toISOString(),
        })),
      })),
    })),
  };
}

/** Fills an empty account. Returns false, and changes nothing, when it already has progress. */
/** Empties the account's progress. The account, its settings and its question reports stay. */
export async function resetProgress(db: Db, userId: string): Promise<void> {
  await db.transaction(async (tx) => {
    for (const table of [round, levelProgress, backlogItem, leetcodeDone]) await tx.delete(table).where(eq(table.userId, userId));
  });
}

export async function importBackup(db: Db, userId: string, backup: Backup): Promise<boolean> {
  return db.transaction(async (tx) => {
    const [level] = await tx.select().from(levelProgress).where(eq(levelProgress.userId, userId)).limit(1);
    const [played] = await tx.select().from(round).where(eq(round.userId, userId)).limit(1);
    const [weak] = await tx.select().from(backlogItem).where(eq(backlogItem.userId, userId)).limit(1);
    if (level || played || weak) return false;
    if (backup.backlog.length)
      await tx
        .insert(backlogItem)
        .values(backup.backlog.map((i) => ({ ...i, userId, createdAt: new Date(i.createdAt) })));
    if (backup.levels.length)
      await tx.insert(levelProgress).values(backup.levels.map((l) => ({ ...l, userId })));
    if (backup.leetcode?.length)
      await tx.insert(leetcodeDone).values(backup.leetcode.map((slug) => ({ userId, slug }))).onConflictDoNothing();
    for (const { questions, submittedAt, startedAt, ...rest } of backup.rounds) {
      const id = crypto.randomUUID();
      const date = submittedAt === null ? null : new Date(submittedAt);
      const started = startedAt ? new Date(startedAt) : date;
      await tx.insert(round).values({ ...rest, id, userId, submittedAt: date, ...(started && { createdAt: started }) });
      if (questions.length)
        await tx.insert(roundQuestion).values(questions.map(({ retries: _, ...q }, position) => ({ ...q, roundId: id, position })));
      const again = questions.flatMap(({ retries }, position) =>
        retries.map((r) => ({
          id: crypto.randomUUID(),
          roundId: id,
          position,
          answer: r.answer!,
          result: r.result,
          submittedAt: new Date(r.submittedAt),
        })),
      );
      if (again.length) await tx.insert(questionRetry).values(again);
    }
    return true;
  });
}
