import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth/server";

const authProxy = auth.middleware({
  // Redirects unauthenticated users to sign-in page
  loginUrl: "/auth/sign-in",
});

export default function proxy(request: NextRequest) {
  // Local development only: skip Neon Auth when DEV_USER_ID is set
  if (process.env.NODE_ENV === "development" && process.env.DEV_USER_ID) {
    return NextResponse.next();
  }
  return authProxy(request);
}

export const config = {
  matcher: [
    // Protected routes requiring authentication
    "/orgs/:path*",
  ],
};