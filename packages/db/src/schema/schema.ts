import {
  integer,
  uuid,
  text,
  snakeCase,
  timestamp,
  pgEnum,
  primaryKey,
  foreignKey,
  unique,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";
import { authUser } from "./auth-schema";
import { sql } from "drizzle-orm";

export const orgRoleEnum = pgEnum("org_role", ["admin", "member"]);
export const boardRoleEnum = pgEnum("board_role", ["viewer", "editor"]);

export const orgs = snakeCase.table("orgs", {
  id: uuid().primaryKey().defaultRandom(),
  title: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const orgMembers = snakeCase.table(
  "org_members",
  {
    orgId: uuid()
      .notNull()
      .references(() => orgs.id, { onDelete: "cascade" }),
    userId: uuid()
      .notNull()
      .references(() => authUser.id, { onDelete: "cascade" }),
    role: orgRoleEnum().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.orgId, table.userId] }),
    index("org_members_user_idx").on(table.userId),
  ],
);

export const boards = snakeCase.table(
  "boards",
  {
    id: uuid().primaryKey().defaultRandom(),
    title: text().notNull(),
    orgId: uuid()
      .notNull()
      .references(() => orgs.id, { onDelete: "cascade" }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    unique().on(table.id, table.orgId),
    index("boards_org_idx").on(table.orgId),
  ],
);

export const boardMembers = snakeCase.table(
  "board_members",
  {
    boardId: uuid().notNull(),
    userId: uuid().notNull(),
    orgId: uuid().notNull(),
    role: boardRoleEnum().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.boardId, table.userId] }),
    //board must belong to orgId
    foreignKey({
      columns: [table.boardId, table.orgId],
      foreignColumns: [boards.id, boards.orgId],
    }).onDelete("cascade"),
    //user must belong to orgId
    foreignKey({
      columns: [table.orgId, table.userId],
      foreignColumns: [orgMembers.orgId, orgMembers.userId],
    }).onDelete("cascade"),
    index("board_members_user_org_idx").on(table.userId, table.orgId),
  ],
);

export const sections = snakeCase.table(
  "sections",
  {
    id: uuid().primaryKey().notNull().defaultRandom(),
    title: text().notNull(),
    boardId: uuid()
      .notNull()
      .references(() => boards.id, { onDelete: "cascade" }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("sections_board_title_unique").on(
      table.boardId,
      sql`lower(${table.title})`,
    ),
  ],
);

export const issues = snakeCase.table(
  "issues",
  {
    id: uuid().primaryKey().notNull().defaultRandom(),
    title: text().notNull(),
    description: text(),
    sectionId: uuid()
      .notNull()
      .references(() => sections.id, { onDelete: "restrict" }),
    position: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique().on(table.sectionId, table.position)],
);

export const comments = snakeCase.table(
  "comments",
  {
    id: uuid().primaryKey().notNull().defaultRandom(),
    content: text().notNull(),
    issueId: uuid()
      .notNull()
      .references(() => issues.id, { onDelete: "cascade" }),
    userId: uuid()
      .notNull()
      .references(() => authUser.id, { onDelete: "cascade" }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("comments_issue_created_idx").on(table.issueId, table.createdAt),
  ],
);
