import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserById } from "@repo/db";
import { auth } from "@/lib/auth/server";

export const getCurrentUser = cache(async () => {
  if (process.env.NODE_ENV === "development" && process.env.DEV_USER_ID) {
    const devId =
      (await cookies()).get("dev_user")?.value ?? process.env.DEV_USER_ID;

    const dev = await getUserById(devId);
    if (!dev) throw new Error(`Dev user ${devId} not found in neon_auth.user`);
    return dev;
  }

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