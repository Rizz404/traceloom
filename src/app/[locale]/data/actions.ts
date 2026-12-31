"use server";

import { eq } from "drizzle-orm";
import { getLocale } from "next-intl/server";
import { headers } from "next/headers";
import { db } from "@/db";
import { user as userTable } from "@/db/schema";
import { blankAnswer } from "@/grading/answer";
import { gradeInWorker } from "@/grading/in-worker";
import { toPublic } from "@/content/public";
import { redirect } from "@/i18n/navigation";
import { auth, currentUser } from "@/lib/auth";
import { limitRate } from "@/lib/rate-limit";
import { importBackup, parseBackup, resetProgress, summarize } from "@/rounds/backup";

export type ImportResult =
  | { status: "preview" | "done"; summary: ReturnType<typeof summarize> }
  | { status: "invalid"; reason: string }
  | { status: "not-empty" };

/** Checks a file, and writes it only when `confirmed`. The file is checked again then. */
export async function importProgress(json: string, confirmed: boolean): Promise<ImportResult> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  limitRate(`grade ${user.id}`, 20);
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

/** Removes all progress but keeps the account, so a backup can be imported. */
export async function resetAccount(form: FormData): Promise<void> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  if (form.get("sure") !== "yes") throw new Error("Not confirmed");
  await resetProgress(db, user.id);
  redirect({ href: { pathname: "/data", query: { reset: "1" } }, locale: await getLocale() });
}

/** Removes the account; every row that belongs to it goes with it. */
export async function deleteAccount(form: FormData): Promise<void> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  if (form.get("sure") !== "yes") throw new Error("Not confirmed");
  await auth.api.signOut({ headers: await headers() });
  await db.delete(userTable).where(eq(userTable.id, user.id));
  redirect({ href: "/", locale: await getLocale() });
}
