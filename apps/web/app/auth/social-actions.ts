"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export async function signInWithSocial(
  _prevState: { error: string } | null,
  formData: FormData,
) {
  const provider = formData.get("provider");

  if (provider !== "google" && provider !== "github") {
    return { error: "Unsupported provider." };
  }

  const origin = (await headers()).get("origin");

  const { data, error } = await auth.signIn.social({
    provider,
    callbackURL: `${origin}/orgs`,
  });

  if (error || !data?.url) {
    return { error: error?.message ?? "Could not start sign in" };
  }

  redirect(data.url);
}
