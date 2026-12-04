"use server";

import { createBoard, getOrgRole } from "@repo/db";
import { auth } from "@/lib/auth/server";
import { revalidatePath } from "next/cache";

export async function submitBoard(
  _prevState: { error: string } | { success: boolean } | null,
  formData: FormData,
  orgId: string,
) {
  const { data: session, error } = await auth.getSession();

  if (error) {
    console.error(error);
    return {error: "Error occurred."};
  }

  if (!session) {
    return {error: "Not signed in"};
  }

  const userId = session.user.id;

  const role = await getOrgRole(userId, orgId);
  if(!role){
    return { error: "No access" }
  }

  const raw = formData.get("name");
  if(typeof raw !== "string"){
    return { error: "Name must be provided" }
  }

  const title = raw.trim();
  if(!title){
    return { error: "Name can't be empty" }
  }

  try {
    await createBoard(userId, orgId, title);
  } catch (error) {
    console.error(error);
    return { error: "Board creation failed." }
  }

  revalidatePath(`/orgs/${orgId}`, "layout");
  return { success: true };
}
