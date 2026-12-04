import { db } from "../client";
import { and, eq } from "drizzle-orm";
import { boardMembers, boards } from "../schema/schema";

export async function getUserBoards(userId: string, orgId: string) {
  return await db
    .select({
      id: boards.id,
      title: boards.title,
      role: boardMembers.role,
      createdAt: boards.createdAt,
    })
    .from(boards)
    .innerJoin(boardMembers, eq(boardMembers.boardId, boards.id))
    .where(and(eq(boardMembers.userId, userId), eq(boardMembers.orgId, orgId)))
    .orderBy(boards.createdAt);
}

export async function getBoard(boardId: string) {
  const [row] = await db
    .select({ id: boards.id, title: boards.title, orgId: boards.orgId })
    .from(boards)
    .where(eq(boards.id, boardId));
  return row ?? null;
}

export async function createBoard(
  userId: string,
  orgId: string,
  title: string,
) {
  const boardId = crypto.randomUUID();
  await db.batch([
    db.insert(boards).values({ id: boardId, title: title, orgId: orgId }),
    db.insert(boardMembers).values({
      boardId: boardId,
      userId: userId,
      orgId: orgId,
      role: "editor",
    }),
  ]);
  return boardId;
}

export async function getBoardRole(userId: string, boardId: string) {
  const [row] = await db
    .select({ role: boardMembers.role })
    .from(boardMembers)
    .where(
      and(eq(boardMembers.userId, userId), eq(boardMembers.boardId, boardId)),
    );

  return row?.role ?? null;
}
