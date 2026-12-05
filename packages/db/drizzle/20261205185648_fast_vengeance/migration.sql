CREATE INDEX "board_members_user_org_idx" ON "board_members" ("user_id","org_id");--> statement-breakpoint
CREATE INDEX "boards_org_idx" ON "boards" ("org_id");--> statement-breakpoint
CREATE INDEX "comments_issue_created_idx" ON "comments" ("issue_id","created_at");--> statement-breakpoint
CREATE INDEX "org_members_user_idx" ON "org_members" ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "sections_board_title_unique" ON "sections" ("board_id",lower("title"));