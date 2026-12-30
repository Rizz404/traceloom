import type { Task } from "@/grading";

export type Localized = Record<"id" | "en", string>;

export interface Question {
  id: string;
  /** Raised whenever the content changes, so history can tell versions apart. */
  version: number;
  level: string;
  prompt: Localized;
  /** Code shown with a `choice` task, which has none of its own. */
  code?: string;
  /** One entry per answer of a `choice` task. */
  choices?: { prompt: Localized; options: Localized[] }[];
  /** Code the editor starts with in a `code` task. */
  starter?: string;
  /** A correct answer to a `code` task. Never send it before submission. */
  solution?: string;
  explanation: Localized;
  task: Task;
}
