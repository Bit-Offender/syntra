import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 });
  }
  const id = new URL(request.url).searchParams.get("user");
  if (!id) return new Response("Missing ?user=", { status: 400 });

  (await cookies()).set("dev_user", id, { httpOnly: true, path: "/" });
  return NextResponse.redirect(new URL("/orgs", request.url));
}