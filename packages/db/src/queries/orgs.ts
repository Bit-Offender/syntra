import { db } from "../client";
import { authUser } from "../schema/auth-schema";
import { orgs, orgMembers } from "../schema/schema";
import { and, eq, sql } from "drizzle-orm";

export async function getUserOrgs(userId: string) {
  return await db
    .select({
      id: orgs.id,
      title: orgs.title,
      role: orgMembers.role,
      createdAt: orgs.createdAt,
    })
    .from(orgs)
    .innerJoin(orgMembers, eq(orgMembers.orgId, orgs.id))
    .where(eq(orgMembers.userId, userId))
    .orderBy(orgs.createdAt);
}

export async function getUserOrg(userId: string, orgId: string) {
  const [row] = await db
    .select({ id: orgs.id, title: orgs.title, role: orgMembers.role })
    .from(orgs)
    .innerJoin(orgMembers, eq(orgMembers.orgId, orgs.id))
    .where(and(eq(orgMembers.userId, userId), eq(orgs.id, orgId)));
  return row ?? null;
}

export async function createOrg(userId: string, orgTitle: string) {
  const uuid = crypto.randomUUID();

  await db.transaction(async (tx) => {
    await tx.insert(orgs).values({ id: uuid, title: orgTitle });
    await tx.insert(orgMembers).values({ orgId: uuid, userId, role: "admin" });
  });

  return uuid;
}

export async function getOrgRole(userId: string, orgId: string) {
  const [row] = await db
    .select({ role: orgMembers.role })
    .from(orgMembers)
    .where(and(eq(orgMembers.orgId, orgId), eq(orgMembers.userId, userId)));

  return row?.role ?? null;
}

export async function addOrgMemberByEmail(input: {
  orgId: string;
  email: string;
  role: "admin" | "member";
  inviterId: string;
}) {
  const { orgId, email, role, inviterId } = input;

  const [user] = await db
    .select({ id: authUser.id })
    .from(authUser)
    .where(eq(sql`lower(${authUser.email})`, email.trim().toLowerCase()));

  if (!user) return "No account with that email. Ask them to sign up first.";
  if (user.id === inviterId) return "You can't change your own role.";

  await db
    .insert(orgMembers)
    .values({ orgId, userId: user.id, role })
    .onConflictDoUpdate({
      target: [orgMembers.orgId, orgMembers.userId],
      set: { role }, 
    });

  return "Member added.";
}
