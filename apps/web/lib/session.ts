import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server"; 

export const getCurrentUser = cache(async () => {
  const { data: session, error } = await auth.getSession({
    query: { disableRefresh: "true" },
  });

  if (error) {
    console.error(error);
    throw new Error("Could not load your session.");
  }

  return session?.user ?? null;
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/sign-in");
  return user;
}