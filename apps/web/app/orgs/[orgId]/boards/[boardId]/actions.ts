"use server";

import {
  createBoardSection,
  createIssue,
  deleteIssue,
  getBoard,
  getBoardRole,
  getBoardSections,
  getOrgRole,
} from "@repo/db";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/session";
import { canEditBoard } from "@/lib/permissions";
import { generateKeyBetween } from "fractional-indexing";

export async function createSection(
  _prevState: { error: string } | { success: boolean } | null,
  formData: FormData,
  orgId: string,
  boardId: string,
) {
  const user = await requireUser();

  const board = await getBoard(boardId);
  if (!board || board.orgId !== orgId) {
    return { error: "Board not found." };
  }

  const orgRole = await getOrgRole(user.id, orgId);
  if (!orgRole) {
    return { error: "No access" };
  }

  if (orgRole !== "admin") {
    const boardRole = await getBoardRole(user.id, boardId);
    if (boardRole !== "editor") {
      return { error: "Only editors can create sections." };
    }
  }

  const raw = formData.get("title");
  if (typeof raw !== "string") {
    return { error: "Name must be provided" };
  }

  const title = raw.trim();
  if (!title) {
    return { error: "Name can't be empty" };
  }

  try {
    await createBoardSection(title, boardId);
  } catch (error) {
    const code = (error as { cause?: { code?: string } }).cause?.code;
    if (code === "23505") {
      return { error: "A section with that name already exists." };
    }
    console.error(error);
    return { error: "Section creation failed." };
  }

  revalidatePath(`/orgs/${orgId}/boards/${boardId}`, "layout");
  return { success: true };
}

export async function createIssueAction(
  _prevState: { error: string } | { success: boolean } | null,
  formData: FormData,
  orgId: string,
  boardId: string,
  sectionId: string,
): Promise<{ error: string } | { success: true }> {
  const user = await requireUser();

  if (!(await canEditBoard(user.id, orgId, boardId))) {
    return { error: "Only editors can create issues." };
  }

  const rawTitle = formData.get("title");
  if (typeof rawTitle !== "string") {
    return { error: "Title must be provided" };
  }

  const title = rawTitle.trim();
  if (!title) {
    return { error: "Title can't be empty" };
  }

  const rawDescription = formData.get("description");
  const description =
    typeof rawDescription === "string"
      ? rawDescription.trim() || undefined
      : undefined;

  const sections = await getBoardSections(boardId);
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return { error: "Section not found." };

  const lastPosition = section.issues.reduce<string | null>(
    (max, i) => (max === null || i.position > max ? i.position : max),
    null,
  );

  try {
    const position = generateKeyBetween(lastPosition, null);
    const id = await createIssue(title, sectionId, position, description);
    if (!id) return { error: "Issue creation failed." };
  } catch (error) {
    const code = (error as { cause?: { code?: string } }).cause?.code;
    if (code === "23505") {
      return { error: "Another issue was just added. Try again." };
    }
    console.error(error);
    return { error: "Issue creation failed." };
  }

  revalidatePath(`/orgs/${orgId}/boards/${boardId}`);
  return { success: true };
}

export async function deleteIssueAction(
  _prevState: { error: string } | { success: boolean } | null,
  orgId: string,
  boardId: string,
  issueId: string,
): Promise<{ error: string } | { success: true }> {
  const user = await requireUser();

  if (!(await canEditBoard(user.id, orgId, boardId))) {
    return { error: "Issue not found" };
  }

  const deletedId = await deleteIssue(issueId, boardId);
  if (!deletedId) return { error: "Issue not found" };

  revalidatePath(`/orgs/${orgId}/boards/${boardId}`);
  return { success: true };
}