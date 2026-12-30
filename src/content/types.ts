import type { Task } from "@/grading";

export type Localized = Record<"id" | "en", string>;

export interface Question {
  id: string;
  /** Raised whenever the content changes, so history can tell versions apart. */
  version: number;
  level: string;
  prompt: Localized;
  /** One entry per answer of a `choice` task. */
  choices?: { prompt: Localized; options: Localized[] }[];
  /** Code the editor starts with in a `code` task. */
  starter?: string;
  explanation: Localized;
  task: Task;
}
