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
} from "drizzle-orm/pg-core";

export const orgRoleEnum = pgEnum("org_role", ["admin", "member"]);
export const boardRoleEnum = pgEnum("board_role", ["viewer", "editor"]);

export const users = snakeCase.table("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: text(),
  email: text().notNull().unique(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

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
      .references(() => users.id, { onDelete: "cascade" }),
    role: orgRoleEnum().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.orgId, table.userId] })],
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
  (table) => [unique().on(table.id, table.orgId)],
);

export const boardMembers = snakeCase.table(
  "board_members",
  {
    boardId: uuid()
      .notNull(),
    userId: uuid()
      .notNull(),
    orgId: uuid()
      .notNull(),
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
  ],
);

export const sections = snakeCase.table("sections", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  title: text().notNull(),
  boardId: uuid()
    .notNull()
    .references(() => boards.id, { onDelete: "cascade" }),
  position: integer().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
},
(table) => [unique().on(table.boardId, table.position)]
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
    position: integer().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique().on(table.sectionId, table.position)],
);

export const comments = snakeCase.table("comments", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  content: text().notNull(),
  issueId: uuid()
    .notNull()
    .references(() => issues.id, { onDelete: "cascade" }),
  userId: uuid()
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
