import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  sections: {
    issues: r.many.issues({
      from: r.sections.id,
      to: r.issues.sectionId,
    }),
  },
}));