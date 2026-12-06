import { getBoard, getBoardRole, getOrgRole } from "@repo/db";

export async function canEditBoard(
  userId: string,
  orgId: string,
  boardId: string,
) {
  const board = await getBoard(boardId);
  if (!board || board.orgId !== orgId) return false;

  const orgRole = await getOrgRole(userId, orgId);
  if (!orgRole) return false;
  if (orgRole === "admin") return true;

  return (await getBoardRole(userId, boardId)) === "editor";
}