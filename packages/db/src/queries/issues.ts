import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "../client";
import { comments, issues, sections } from "../schema/schema";
import { authUser } from "../schema/auth-schema";
import { escape } from "node:querystring";

export async function createIssue(
  title: string,
  sectionId: string,
  position: string,
  description?: string,
) {
  const [issue] = await db
    .insert(issues)
    .values({ title, sectionId, position, description })
    .returning({ id: issues.id });
  return issue?.id ?? null;
}

export async function deleteIssue(issueId: string, boardId: string) {
  const [deleted] = await db
    .delete(issues)
    .where(
      and(
        eq(issues.id, issueId),
        inArray(
          issues.sectionId,
          db
            .select({ id: sections.id })
            .from(sections)
            .where(eq(sections.boardId, boardId)),
        ),
      ),
    )
    .returning({ id: issues.id });
  return deleted?.id ?? null;
}

export async function getIssueComments(issueId: string) {
  return db
    .select({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      authorName: authUser.name,
      authorImage: authUser.image,
    })
    .from(comments)
    .innerJoin(authUser, eq(comments.userId, authUser.id))
    .where(eq(comments.issueId, issueId))
    .orderBy(comments.createdAt);
}

export async function updateIssue(issueId: string, position: string, sectionId: string){
  const res = await db.update(issues).set({position, sectionId}).where(eq(issues.id, issueId)).returning({id: issues.id});
  if(res.length === 0){
    return { error: "Could not update issues" }
  }
  return { success: true };
}