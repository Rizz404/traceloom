import type { Task } from "@/grading";
import type { Int } from "./vary";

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
  /** Makes the parts that depend on values again with new ones. See `varying`. */
  vary?: (int: Int) => Pick<Question, "explanation" | "task">;
}

export interface LessonSection {
  title: Localized;
  /** Paragraphs separated by a blank line. Text between backticks is shown as code. */
  body: Localized;
  /** A complete program the learner can step through. */
  code?: string;
}

export interface Lesson {
  level: string;
  sections: LessonSection[];
}

/** Everything about one level in a language other than TypeScript. The language is added to each task later. */
export interface LevelContent {
  lesson: Lesson;
  questions: Question[];
}
