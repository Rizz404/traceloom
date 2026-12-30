"use server";

import { db } from "@/db";
import { blankAnswer } from "@/grading/answer";
import { gradeInWorker } from "@/grading/in-worker";
import { toPublic } from "@/content/public";
import { currentUser } from "@/lib/auth";
import { importBackup, parseBackup, summarize } from "@/rounds/backup";

export type ImportResult =
  | { status: "preview" | "done"; summary: ReturnType<typeof summarize> }
  | { status: "invalid"; reason: string }
  | { status: "not-empty" };

/** Checks a file, and writes it only when `confirmed`. The file is checked again then. */
export async function importProgress(json: string, confirmed: boolean): Promise<ImportResult> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  try {
    const backup = parseBackup(json);
    // An open round still has to be graded, so its keys must work.
    const open = backup.rounds.filter((r) => !r.submittedAt).flatMap((r) => r.questions);
    if (open.length)
      await gradeInWorker(open.map(({ question }) => ({ task: question.task, answer: blankAnswer(toPublic(question)) })));
    const summary = summarize(backup);
    if (!confirmed) return { status: "preview", summary };
    return (await importBackup(db, user.id, backup)) ? { status: "done", summary } : { status: "not-empty" };
  } catch (e) {
    console.error("import refused", e instanceof Error ? e.message : e);
    return { status: "invalid", reason: e instanceof Error ? e.message.slice(0, 200) : "" };
  }
}
