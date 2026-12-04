import { db } from "../client";
import { orgs, orgMembers } from "../schema/schema";
import { and, eq } from "drizzle-orm";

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

  await db.batch([
    db.insert(orgs).values({ id: uuid, title: orgTitle }),
    db
      .insert(orgMembers)
      .values({ orgId: uuid, userId: userId, role: "admin" }),
  ]);

  return uuid;
}

export async function getOrgRole(userId: string, orgId: string) {
  const [row] = await db
    .select({ role: orgMembers.role })
    .from(orgMembers)
    .where(and(eq(orgMembers.orgId, orgId), eq(orgMembers.userId, userId)));

  return row?.role ?? null;
}
