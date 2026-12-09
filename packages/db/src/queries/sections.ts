import { eq } from "drizzle-orm";
import { db } from "../client";
import { sections } from "../schema/schema";

export async function getBoardSections(boardId: string) {
  return await db.query.sections.findMany({
    where: { boardId },
    orderBy: { createdAt: "asc" },
    with: {
      issues: {
        columns: { id: true, title: true, description: true, position: true, sectionId: true},
        orderBy: { position: "asc" }
      }
    }
  })
}

export async function createBoardSection(title: string, boardId: string) {
  const [section] = await db
    .insert(sections)
    .values({ title, boardId })
    .returning({ id: sections.id });
  return section?.id ?? null;
}
