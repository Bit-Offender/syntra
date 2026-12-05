"use server";

import { createBoard, getOrgRole } from "@repo/db";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/session";

export type BoardState =
  | { error: string; name: string }
  | { success: true }
  | null;

export async function submitBoard(
  _prevState: BoardState,
  formData: FormData, 
  orgId: string,
): Promise<BoardState> {
  const user = await requireUser();

  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";
  const title = name.trim();

  if (!title) return { error: "Name can't be empty", name };
  if (title.length > 100) {
    return { error: "Name must be 100 characters or fewer", name };
  }

  try {
    const role = await getOrgRole(user.id, orgId);
    if (role !== "admin") {
      return { error: "Only admins can create boards", name };
    }

    await createBoard(user.id, orgId, title);
  } catch (error) {
    console.error(error);
    return { error: "Board creation failed. Please try again.", name };
  }

  revalidatePath(`/orgs/${orgId}`, "layout");
  return { success: true };
}