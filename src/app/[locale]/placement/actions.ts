"use server";

import { parseAnswer } from "@/grading/answer";
import { gradeInWorker } from "@/grading/in-worker";
import { currentUser } from "@/lib/auth";
import { parseLanguage } from "@/lib/language";
import { limitRate } from "@/lib/rate-limit";
import { placementQuestions, suggestStart } from "@/rounds/placement";

/** Suggests a level to start with. Nothing is stored, so no level can become `LULUS`. */
export async function checkPlacement(language: string, values: unknown[]): Promise<{ correct: number; level: string }> {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  limitRate(`grade ${user.id}`, 20);
  const items = placementQuestions(parseLanguage(language)).map(({ question: { task } }, i) => {
    const answer = parseAnswer(values[i]);
    if (answer?.type !== task.type) throw new Error("Answer refused");
    return { task, answer };
  });
  const correct = (await gradeInWorker(items)).map((g) => g.correct);
  return { correct: correct.filter(Boolean).length, level: suggestStart(correct) };
}
