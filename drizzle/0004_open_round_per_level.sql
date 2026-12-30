DROP INDEX "round_open_idx";--> statement-breakpoint
CREATE UNIQUE INDEX "round_open_idx" ON "round" USING btree ("user_id","mode",coalesce("level", '')) WHERE "round"."submitted_at" is null;