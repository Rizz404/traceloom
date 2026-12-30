"use server";

import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect as redirectTo } from "next/navigation";
import { questionsOf } from "@/content";
import { levels } from "@/content/roadmap";
import { db } from "@/db";
import { redirect } from "@/i18n/navigation";
import { auth, currentUser } from "@/lib/auth";
import { decideLevel, startRound } from "@/rounds";
import { pickQuestions, timesSeen } from "@/rounds/pick";

const decisions = ["DILANJUTKAN", "DITUNDA", "SKIP"] as const;

export async function signIn() {
  const { url } = await auth.api.signInSocial({
    body: { provider: "github", callbackURL: `/${await getLocale()}/roadmap` },
    headers: await headers(),
  });
  if (!url) throw new Error("GitHub sign-in returned no address");
  redirectTo(url);
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect({ href: "/", locale: await getLocale() });
}

async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  return user;
}

export async function startLevel(level: string) {
  const user = await requireUser();
  const picked = pickQuestions(questionsOf(level), await timesSeen(db, user.id));
  if (!picked) throw new Error(`No round for level ${level}`);
  const id = await startRound(db, user.id, { mode: "continue", level, ...picked });
  redirect({ href: `/round/${id}`, locale: await getLocale() });
}

export async function decide(level: string, form: FormData) {
  const user = await requireUser();
  const status = decisions.find((d) => d === form.get("status"));
  if (!status || !levels.some((l) => l.id === level)) throw new Error("Unknown decision");
  await decideLevel(db, user.id, level, status);
  revalidatePath("/[locale]/roadmap", "page");
  revalidatePath("/[locale]/level/[id]", "page");
}
