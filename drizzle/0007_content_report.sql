CREATE TABLE "content_report" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "content_report_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" text NOT NULL,
	"question_id" text NOT NULL,
	"version" integer NOT NULL,
	"reason" text NOT NULL,
	"message" text NOT NULL,
	"closed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "content_report_once" UNIQUE("user_id","question_id","version")
);
--> statement-breakpoint
ALTER TABLE "content_report" ADD CONSTRAINT "content_report_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;