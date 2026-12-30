ALTER TYPE "public"."round_mode" ADD VALUE 'interview';--> statement-breakpoint
CREATE TABLE "leetcode_done" (
	"user_id" text NOT NULL,
	"slug" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "leetcode_done_user_id_slug_pk" PRIMARY KEY("user_id","slug")
);
--> statement-breakpoint
ALTER TABLE "round" ADD COLUMN "minutes" integer;--> statement-breakpoint
ALTER TABLE "round" ADD COLUMN "notes" jsonb;--> statement-breakpoint
ALTER TABLE "leetcode_done" ADD CONSTRAINT "leetcode_done_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;