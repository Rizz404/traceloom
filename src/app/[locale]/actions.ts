"use server";

import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect as redirectTo } from "next/navigation";
import { questionsIn, questionsOf } from "@/content";
import { levels, phases } from "@/content/roadmap";
import type { Question } from "@/content/types";
import { db } from "@/db";
import { redirect } from "@/i18n/navigation";
import { withTrace } from "@/grading/companion";
import { auth, currentUser } from "@/lib/auth";
import { currentLanguage, parseLanguage, rememberLanguage } from "@/lib/language";
import { decideLevel, openRoundId, startRound } from "@/rounds";
import { backlogOf, putInBacklog, removeFromBacklog, topicOf } from "@/rounds/backlog";
import { pickQuestions, playedRounds } from "@/rounds/pick";
import { progressOf } from "@/rounds/progress";
import { parseFilter, randomPool } from "@/rounds/random";

const decisions = ["DILANJUTKAN", "DITUNDA", "SKIP"] as const;

export async function signIn() {
  const { url } = await auth.api.signInSocial({
    body: { provider: "github", callbackURL: `/${await getLocale()}/dashboard` },
    headers: await headers(),
  });
  if (!url) throw new Error("GitHub sign-in returned no address");
  redirectTo(url);
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  revalidatePath("/", "layout");
  redirect({ href: "/", locale: await getLocale() });
}

/** Sets the language of theory, new rounds and the playground. Started rounds keep theirs. */
export async function chooseLanguage(value: string) {
  await rememberLanguage(parseLanguage(value));
  revalidatePath("/", "layout");
}

/** Output questions get a trace table, which backlog topics require. */
async function addTraces(userId: string, picked: Question[]): Promise<Question[]> {
  const backlog = new Set((await backlogOf(db, userId)).map((i) => i.topic));
  return picked.map((q) => withTrace(q, backlog.has(topicOf(q.level) ?? "")));
}

async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  return user;
}

export async function startLevel(level: string) {
  const user = await requireUser();
  const pool = randomPool(questionsOf(level, await currentLanguage()), { scope: "free" }, () => undefined);
  const picked = pickQuestions(pool, await playedRounds(db, user.id));
  if (!picked) throw new Error(`No round for level ${level}`);
  const id = await startRound(db, user.id, {
    mode: "continue",
    level,
    ...picked,
    questions: await addTraces(user.id, picked.questions),
  });
  redirect({ href: `/round/${id}`, locale: await getLocale() });
}

/** Opens the unfinished random round when there is one, whatever the filter says. */
export async function startRandom(form: FormData) {
  const user = await requireUser();
  const locale = await getLocale();
  const open = await openRoundId(db, user.id, "random");
  if (open) return redirect({ href: `/round/${open}`, locale });
  const filter = parseFilter((name) => form.get(name));
  const progress = await progressOf(db, user.id);
  const backlog = new Set((await backlogOf(db, user.id)).map((i) => i.topic));
  const pool = randomPool(questionsIn(await currentLanguage()), filter, (level) => progress.get(level)?.status, (q) =>
    backlog.has(topicOf(q.level) ?? ""),
  );
  const picked = pickQuestions(pool, await playedRounds(db, user.id));
  if (!picked) {
    const query = {
      few: "1",
      scope: filter.scope,
      phase: String(filter.phase ?? ""),
      topic: filter.topic ?? "",
      step: String(filter.step ?? ""),
      type: filter.type ?? "",
    };
    return redirect({ href: { pathname: "/random", query }, locale });
  }
  const id = await startRound(db, user.id, {
    mode: "random",
    level: null,
    ...picked,
    questions: await addTraces(user.id, picked.questions),
  });
  redirect({ href: `/round/${id}`, locale });
}

/** A random round about one topic. An unfinished random round is resumed first. */
export async function practiceTopic(topic: string) {
  const user = await requireUser();
  const locale = await getLocale();
  let id = await openRoundId(db, user.id, "random");
  if (!id) {
    const pool = randomPool(questionsIn(await currentLanguage()), { scope: "free", topic }, () => undefined);
    const picked = pickQuestions(pool, await playedRounds(db, user.id));
    if (!picked) throw new Error(`No round for topic ${topic}`);
    id = await startRound(db, user.id, {
      mode: "random",
      level: null,
      ...picked,
      questions: await addTraces(user.id, picked.questions),
    });
  }
  redirect({ href: `/round/${id}`, locale });
}

/** Adds a topic, changes its priority, or removes it. Without a bound topic the form names it. */
export async function changeBacklog(bound: string | null, form: FormData) {
  const user = await requireUser();
  const topic = bound ?? form.get("topic");
  const known = phases.flatMap((p) => p.topics).find((t) => t.id === topic);
  if (!known) throw new Error("Unknown topic");
  const value = form.get("priority");
  const priority = (["high", "medium", "low"] as const).find((p) => p === value);
  if (priority) await putInBacklog(db, user.id, known.id, priority);
  else if (value === "remove") await removeFromBacklog(db, user.id, known.id);
  else throw new Error("Unknown priority");
  revalidatePath("/[locale]/backlog", "page");
}

export async function decide(level: string, form: FormData) {
  const user = await requireUser();
  const status = decisions.find((d) => d === form.get("status"));
  if (!status || !levels.some((l) => l.id === level)) throw new Error("Unknown decision");
  await decideLevel(db, user.id, level, status);
  revalidatePath("/[locale]/roadmap", "page");
  revalidatePath("/[locale]/level/[id]", "page");
}
