import { db } from "../client";
import { comments } from "../schema/schema";

export async function createComment(
  issueId: string,
  userId: string,
  content: string,
) {
  const commentId = await db
    .insert(comments)
    .values({ userId, issueId, content })
    .returning({ id: comments.id });
  return commentId;
}
