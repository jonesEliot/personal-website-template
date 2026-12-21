import { integer, pgTable, text } from "drizzle-orm/pg-core";

// Après chaque changement dans ce fichier : npx drizzle-kit push

export const profilTable = pgTable("profil", {
  id: integer().primaryKey(), // Une seule ligne, avec l'id 1
  title: text().notNull(),
  subtitle: text().notNull().default(""),
  text: text().notNull(),
});

// Les groupes de skills (ex. "Generative AI"), avec leurs skills en dessous
export const skillGroupsTable = pgTable("skill_groups", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
});

export const skillsTable = pgTable("skills", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  groupId: integer()
    .notNull()
    .references(() => skillGroupsTable.id),
});

export const projectsTable = pgTable("projects", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  description: text().notNull(),
});

export const parcoursTable = pgTable("parcours", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  date: text().notNull(),
  title: text().notNull(),
  description: text().notNull(),
});
