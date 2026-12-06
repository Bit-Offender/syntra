"use server";

import { createOrg } from "@repo/db";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/session";

export async function submitOrg(
  _prevState: { error: string } | { success: boolean } | null,
  formData: FormData,
) {
  const user = await requireUser();

  const userId = user.id;

  const raw = formData.get("name");
  if (typeof raw !== "string") {
    return { error: "Name must be provided" };
  }

  const title = raw.trim();
  if (!title) {
    return { error: "Name can't be empty" };
  }

  if (title.length > 100) {
    return { error: "Name must be 100 characters or fewer" };
  }

  try {
    await createOrg(userId, title);
  } catch (error) {
    console.error(error);
    return { error: "Org creation failed." };
  }

  revalidatePath("/orgs");
  return { success: true };
}
