"use server";

import { and, eq } from "drizzle-orm";
import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { questionsIn } from "@/content";
import { leetcode } from "@/content/leetcode";
import { phases } from "@/content/roadmap";
import { db } from "@/db";
import { type InterviewNotes, leetcodeDone, noteSteps } from "@/db/schema";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { currentLanguage } from "@/lib/language";
import { openRoundId, saveNotes, startRound } from "@/rounds";
import { pickQuestions, playedRounds } from "@/rounds/pick";
import { progressOf } from "@/rounds/progress";
import { randomPool } from "@/rounds/random";

const interviewLevels = new Set(
  phases.filter((p) => p.number >= 3).flatMap((p) => p.topics.flatMap((t) => t.levels.map((l) => l.id))),
);

async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  return user;
}

/** Resumes the unfinished interview, or starts one with a coding question whose topic stays hidden. */
export async function startInterview(form: FormData) {
  const user = await requireUser();
  const locale = await getLocale();
  let id = await openRoundId(db, user.id, "interview");
  if (!id) {
    const minutes = [25, 35, 45].find((m) => String(m) === form.get("minutes")) ?? 35;
    const scope = form.get("scope") === "free" ? "free" : "progress";
    const progress = await progressOf(db, user.id);
    const coding = questionsIn(await currentLanguage()).filter((q) => interviewLevels.has(q.level));
    const pool = randomPool(coding, { scope, type: "code" }, (level) => progress.get(level)?.status);
    const picked = pickQuestions(pool, await playedRounds(db, user.id), 1);
    if (!picked) return redirect({ href: { pathname: "/interview", query: { few: "1" } }, locale });
    id = await startRound(db, user.id, { mode: "interview", level: null, minutes, ...picked });
  }
  redirect({ href: `/round/${id}`, locale });
}

export async function saveInterviewNotes(roundId: string, value: Record<string, unknown>): Promise<void> {
  const user = await requireUser();
  const entries = noteSteps.map((step) => {
    const text = value[step];
    if (typeof text !== "string" || text.length > 5000) throw new Error("Notes refused");
    return [step, text];
  });
  await saveNotes(db, user.id, roundId, Object.fromEntries(entries) as InterviewNotes);
}

export async function markLeetcode(slug: string, done: boolean): Promise<void> {
  const user = await requireUser();
  if (!leetcode.some((p) => p.slug === slug)) throw new Error("Unknown problem");
  if (done) await db.insert(leetcodeDone).values({ userId: user.id, slug }).onConflictDoNothing();
  else await db.delete(leetcodeDone).where(and(eq(leetcodeDone.userId, user.id), eq(leetcodeDone.slug, slug)));
  revalidatePath("/[locale]/interview", "page");
}
