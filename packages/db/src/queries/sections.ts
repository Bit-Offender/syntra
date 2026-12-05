import { eq } from "drizzle-orm";
import { db } from "../client";
import { sections } from "../schema/schema";

export async function getBoardSections(boardId: string) {
  return await db
    .select()
    .from(sections)
    .where(eq(sections.boardId, boardId))
    .orderBy(sections.createdAt);
}

export async function createBoardSection(title: string, boardId: string) {
  const [section] = await db
    .insert(sections)
    .values({ title, boardId })
    .returning({ id: sections.id });
  return section?.id ?? null;
}
