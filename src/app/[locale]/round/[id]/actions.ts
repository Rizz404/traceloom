"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { parseAnswer } from "@/grading/answer";
import { gradeInWorker } from "@/grading/in-worker";
import { currentUser } from "@/lib/auth";
import { limitRate } from "@/lib/rate-limit";
import { mistakeLabels } from "@/grading/labels";
import { type DraftResult, saveDraft, submitRound } from "@/rounds";
import { reportQuestion, reportReasons } from "@/rounds/report";
import { relabel, retryQuestion } from "@/rounds/retry";

export async function saveAnswer(
  roundId: string,
  position: number,
  revision: number,
  value: unknown,
): Promise<DraftResult> {
  const user = await currentUser();
  const answer = parseAnswer(value);
  if (!user || !answer) throw new Error("Answer refused");
  return saveDraft(db, user.id, { roundId, position, revision, answer });
}

export async function submit(roundId: string): Promise<void> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  limitRate(`grade ${user.id}`, 20);
  await submitRound(db, user.id, roundId, gradeInWorker);
  revalidatePath("/[locale]/round/[id]", "page");
}

/** Grades another attempt at a submitted question. The browser picks `id`, so sending twice stores one attempt. */
export async function sendRetry(id: string, roundId: string, position: number, value: unknown): Promise<void> {
  const user = await currentUser();
  const answer = parseAnswer(value);
  if (!user || !answer || !/^[\da-f-]{36}$/.test(id)) throw new Error("Answer refused");
  limitRate(`grade ${user.id}`, 20);
  await retryQuestion(db, user.id, { id, roundId, position, answer }, gradeInWorker);
  revalidatePath("/[locale]/round/[id]/question/[number]", "page");
}

export async function changeLabels(roundId: string, position: number, form: FormData): Promise<void> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  const picked = form.getAll("label");
  await relabel(db, user.id, roundId, position, mistakeLabels.filter((l) => picked.includes(l)));
  revalidatePath("/[locale]/round/[id]", "page");
}

export async function sendReport(roundId: string, position: number, form: FormData): Promise<void> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  limitRate(`report ${user.id}`, 10);
  const reason = reportReasons.find((r) => r === form.get("reason"));
  const message = String(form.get("message") ?? "").trim().slice(0, 2000);
  if (!reason) throw new Error("Report refused");
  await reportQuestion(db, user.id, { roundId, position, reason, message });
}
