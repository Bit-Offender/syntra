import { eq } from "drizzle-orm";
import { db } from "../client";
import { authUser } from "../schema/auth-schema";

export async function getUserById(id: string) {
  const [user] = await db
    .select({
      id: authUser.id,
      name: authUser.name,
      email: authUser.email,
      image: authUser.image,
    })
    .from(authUser)
    .where(eq(authUser.id, id));
  return user ?? null;
}