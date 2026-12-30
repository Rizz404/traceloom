import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  foreignKey,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type { Question } from "@/content/types";
import type { Answer, Grade } from "@/grading";

const createdAt = timestamp("created_at", { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp("updated_at", { withTimezone: true })
  .defaultNow()
  .$onUpdate(() => new Date())
  .notNull();

// The first five tables follow the columns Better Auth expects.
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt,
  updatedAt,
});

const userId = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: userId(),
    createdAt,
    updatedAt,
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: userId(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt,
    updatedAt,
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

export const localeEnum = pgEnum("locale", ["id", "en"]);
export const themeEnum = pgEnum("theme", ["system", "light", "dark"]);

export const userSettings = pgTable("user_settings", {
  userId: userId().primaryKey(),
  locale: localeEnum("locale").default("id").notNull(),
  theme: themeEnum("theme").default("system").notNull(),
  /** Offer the trace table on every tracing question, not only on backlog topics. */
  alwaysTrace: boolean("always_trace").default(false).notNull(),
  updatedAt,
});

/** The steps of an interview around the code itself. */
export const noteSteps = ["clarify", "approach", "edgeCases", "complexity"] as const;
export type InterviewNotes = Record<(typeof noteSteps)[number], string>;

export const levelStatusEnum = pgEnum("level_status", [
  "BELUM",
  "AKTIF",
  "LULUS",
  "DILANJUTKAN",
  "DITUNDA",
  "SKIP",
]);
export const roundModeEnum = pgEnum("round_mode", ["continue", "random", "interview"]);

export const levelProgress = pgTable(
  "level_progress",
  {
    userId: userId(),
    level: text("level").notNull(),
    status: levelStatusEnum("status").notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [primaryKey({ columns: [t.userId, t.level] })],
);

export const round = pgTable(
  "round",
  {
    id: text("id").primaryKey(),
    userId: userId(),
    mode: roundModeEnum("mode").notNull(),
    /** Empty when a random round mixes levels. */
    level: text("level"),
    /** The level had no unseen questions left. */
    repeated: boolean("repeated").default(false).notNull(),
    /** Played before TraceLoom: it has a score but no questions, and its date is not real. */
    imported: boolean("imported").default(false).notNull(),
    score: integer("score"),
    /** Only for interviews: the planned length, and what the learner wrote next to the code. */
    minutes: integer("minutes"),
    notes: jsonb("notes").$type<InterviewNotes>(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    createdAt,
  },
  (t) => [
    index("round_user_id_idx").on(t.userId, t.submittedAt),
    uniqueIndex("round_open_idx").on(t.userId, t.mode, sql`coalesce(${t.level}, '')`).where(sql`${t.submittedAt} is null`),
  ],
);

export const roundQuestion = pgTable(
  "round_question",
  {
    roundId: text("round_id")
      .notNull()
      .references(() => round.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    /** A copy, so later content changes never alter history. */
    question: jsonb("question").$type<Question>().notNull(),
    answer: jsonb("answer").$type<Answer>(),
    result: jsonb("result").$type<Grade>(),
    revision: integer("revision").default(0).notNull(),
  },
  (t) => [primaryKey({ columns: [t.roundId, t.position] })],
);

/** Another attempt at a submitted question. It never counts as a round. */
export const questionRetry = pgTable(
  "question_retry",
  {
    id: text("id").primaryKey(),
    roundId: text("round_id").notNull(),
    position: integer("position").notNull(),
    answer: jsonb("answer").$type<Answer>().notNull(),
    result: jsonb("result").$type<Grade>().notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    foreignKey({ columns: [t.roundId, t.position], foreignColumns: [roundQuestion.roundId, roundQuestion.position] }).onDelete("cascade"),
    index("question_retry_question_idx").on(t.roundId, t.position),
  ],
);

export const priorityEnum = pgEnum("priority", ["high", "medium", "low"]);

/** Topics to strengthen. Review dates are derived from rounds, never stored. */
export const backlogItem = pgTable(
  "backlog_item",
  {
    userId: userId(),
    topic: text("topic").notNull(),
    priority: priorityEnum("priority").default("medium").notNull(),
    createdAt,
  },
  (t) => [primaryKey({ columns: [t.userId, t.topic] })],
);

/** LeetCode problems the learner marked as solved. */
export const leetcodeDone = pgTable(
  "leetcode_done",
  { userId: userId(), slug: text("slug").notNull(), createdAt },
  (t) => [primaryKey({ columns: [t.userId, t.slug] })],
);

/** A learner's note that a question is wrong. */
export const contentReport = pgTable(
  "content_report",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: userId(),
    questionId: text("question_id").notNull(),
    version: integer("version").notNull(),
    reason: text("reason", { enum: ["key", "wording", "translation", "other"] }).notNull(),
    message: text("message").notNull(),
    closed: boolean("closed").default(false).notNull(),
    createdAt,
  },
  (t) => [unique("content_report_once").on(t.userId, t.questionId, t.version)],
);
