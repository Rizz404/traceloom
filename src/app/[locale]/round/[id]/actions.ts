"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { parseAnswer } from "@/grading/answer";
import { gradeInWorker } from "@/grading/in-worker";
import { currentUser } from "@/lib/auth";
import { type DraftResult, saveDraft, submitRound } from "@/rounds";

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
  await submitRound(db, user.id, roundId, gradeInWorker);
  revalidatePath("/[locale]/round/[id]", "page");
}
