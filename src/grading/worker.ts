import { parentPort } from "node:worker_threads";
import { type Answer, grade, type Task } from ".";

parentPort!.once("message", (items: { task: Task; answer: Answer }[]) => {
  parentPort!.postMessage(items.map(({ task, answer }) => grade(task, answer)));
});
