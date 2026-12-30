CREATE TYPE "public"."level_status" AS ENUM('BELUM', 'AKTIF', 'LULUS', 'DILANJUTKAN', 'DITUNDA', 'SKIP');--> statement-breakpoint
CREATE TYPE "public"."round_mode" AS ENUM('continue', 'random');--> statement-breakpoint
CREATE TABLE "level_progress" (
	"user_id" text NOT NULL,
	"level" text NOT NULL,
	"status" "level_status" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "level_progress_user_id_level_pk" PRIMARY KEY("user_id","level")
);
--> statement-breakpoint
CREATE TABLE "round" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"mode" "round_mode" NOT NULL,
	"level" text,
	"repeated" boolean DEFAULT false NOT NULL,
	"score" integer,
	"submitted_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "round_question" (
	"round_id" text NOT NULL,
	"position" integer NOT NULL,
	"question" jsonb NOT NULL,
	"answer" jsonb,
	"result" jsonb,
	"revision" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "round_question_round_id_position_pk" PRIMARY KEY("round_id","position")
);
--> statement-breakpoint
ALTER TABLE "level_progress" ADD CONSTRAINT "level_progress_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "round" ADD CONSTRAINT "round_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "round_question" ADD CONSTRAINT "round_question_round_id_round_id_fk" FOREIGN KEY ("round_id") REFERENCES "public"."round"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "round_user_id_idx" ON "round" USING btree ("user_id","submitted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "round_open_idx" ON "round" USING btree ("user_id","mode") WHERE "round"."submitted_at" is null;