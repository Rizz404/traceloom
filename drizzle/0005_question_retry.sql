CREATE TABLE "question_retry" (
	"id" text PRIMARY KEY NOT NULL,
	"round_id" text NOT NULL,
	"position" integer NOT NULL,
	"answer" jsonb NOT NULL,
	"result" jsonb NOT NULL,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "question_retry" ADD CONSTRAINT "question_retry_round_id_position_round_question_round_id_position_fk" FOREIGN KEY ("round_id","position") REFERENCES "public"."round_question"("round_id","position") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "question_retry_question_idx" ON "question_retry" USING btree ("round_id","position");