import { db } from "../client";
import { and, eq, sql } from "drizzle-orm";
import { boardMembers, boards, orgMembers, sections } from "../schema/schema";
import { authUser } from "../schema/auth-schema";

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

  await db.transaction(async (tx) => {
    await tx.insert(boards).values({ id: boardId, title, orgId });
    await tx
      .insert(boardMembers)
      .values({ boardId, userId, orgId, role: "editor" });
    await tx.insert(sections).values(
      DEFAULT_SECTIONS.map((sectionTitle, index) => ({
        boardId,
        title: sectionTitle,
        createdAt: new Date(now + index),
      })),
    );
  });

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

export async function addBoardMemberByEmail(input: {
  orgId: string;
  boardId: string;
  email: string;
  role: "viewer" | "editor";
  inviterId: string;
}) {
  const { orgId, boardId, email, role, inviterId } = input;

  const [user] = await db
    .select({ id: authUser.id })
    .from(authUser)
    .where(eq(sql`lower(${authUser.email})`, email.trim().toLowerCase()));

  if (!user) return "No account with that email. Ask them to sign up first.";
  if (user.id === inviterId) return "You can't change your own role.";

  await db.transaction(async (tx) => {
    await tx
      .insert(orgMembers)
      .values({ orgId, userId: user.id, role: "member" })
      .onConflictDoNothing(); // never downgrades an existing admin

    await tx
      .insert(boardMembers)
      .values({ boardId, orgId, userId: user.id, role })
      .onConflictDoUpdate({
        target: [boardMembers.boardId, boardMembers.userId],
        set: { role }, 
        setWhere: eq(boardMembers.orgId, orgId),
      });
  });

  return "Member added.";
}
