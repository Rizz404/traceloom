import { Worker } from "node:worker_threads";
import type { Answer, Grade, Task } from ".";

const MAX_WORKERS = 2;
const TIME_LIMIT = 20_000;
let running = 0;
const waiting: (() => void)[] = [];

/**
 * Grades away from the main thread, so slow learner code never blocks other requests.
 * Only a few workers run at once; the rest wait, which keeps memory use bounded.
 */
export async function gradeInWorker(items: { task: Task; answer: Answer }[]): Promise<Grade[]> {
  if (running >= MAX_WORKERS) await new Promise<void>((resolve) => waiting.push(resolve));
  else running++;
  try {
    return await work(items);
  } finally {
    // The next in line takes over this place, so `running` stays the same.
    const next = waiting.shift();
    if (next) next();
    else running--;
  }
}

function work(items: { task: Task; answer: Answer }[]): Promise<Grade[]> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      resourceLimits: { maxOldGenerationSizeMb: 256 },
    });
    const timer = setTimeout(() => void worker.terminate(), TIME_LIMIT);
    worker.once("message", (grades: Grade[]) => {
      resolve(grades);
      void worker.terminate();
    });
    worker.once("error", reject);
    worker.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Grading worker stopped with code ${code}`));
    });
    // Not workerData: Turbopack replaces it with its own when it bundles the worker.
    worker.postMessage(items);
  });
}
