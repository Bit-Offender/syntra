"use server";

import { createOrg } from "@repo/db";
import { auth } from "@/lib/auth/server";
import { revalidatePath } from "next/cache";

export async function submitOrg(
  _prevState: { error: string } | { success: boolean } | null,
  formData: FormData,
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

  const raw = formData.get("name");
  if(typeof raw !== "string"){
    return { error: "Name must be provided" }
  }

  const title = raw.trim();
  if(!title){
    return { error: "Name can't be empty" }
  }

  try {
    await createOrg(userId, title);
  } catch (error) {
    console.error(error);
    return { error: "Org creation failed." }
  }

  revalidatePath("/orgs");
  return { success: true };
}
