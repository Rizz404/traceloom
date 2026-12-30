import { Worker } from "node:worker_threads";
import type { Answer, Grade, Task } from ".";

/** Grades away from the main thread, so slow learner code never blocks other requests. */
export function gradeInWorker(items: { task: Task; answer: Answer }[]): Promise<Grade[]> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      resourceLimits: { maxOldGenerationSizeMb: 256 },
    });
    worker.once("message", (grades: Grade[]) => {
      resolve(grades);
      void worker.terminate();
    });
    worker.once("error", reject);
    worker.once("exit", (code) => reject(new Error(`Grading worker stopped with code ${code}`)));
    // Not workerData: Turbopack replaces it with its own when it bundles the worker.
    worker.postMessage(items);
  });
}
