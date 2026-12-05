import { db } from "../client";
import { and, eq } from "drizzle-orm";
import { boardMembers, boards, sections } from "../schema/schema";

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

const DEFAULT_SECTIONS = ["To Do", "In Progress", "Completed"];

export async function createBoard(
  userId: string,
  orgId: string,
  title: string,
) {
  const boardId = crypto.randomUUID();
  const now = Date.now();

  await db.batch([
    db.insert(boards).values({ id: boardId, title, orgId }),
    db.insert(boardMembers).values({ boardId, userId, orgId, role: "editor" }),
    db.insert(sections).values(
      DEFAULT_SECTIONS.map((sectionTitle, index) => ({
        boardId,
        title: sectionTitle,
        createdAt: new Date(now + index),
      })),
    ),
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
