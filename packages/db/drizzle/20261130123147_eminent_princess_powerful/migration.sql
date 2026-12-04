ALTER TABLE "comments" DROP CONSTRAINT "comments_user_id_users_id_fkey";--> statement-breakpoint
ALTER TABLE "org_members" DROP CONSTRAINT "org_members_user_id_users_id_fkey";--> statement-breakpoint
DROP TABLE "users";--> statement-breakpoint
ALTER TABLE "issues" ALTER COLUMN "position" SET DATA TYPE text USING "position"::text;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "neon_auth"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "org_members" ADD CONSTRAINT "org_members_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "neon_auth"."user"("id") ON DELETE CASCADE;