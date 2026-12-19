import { integer, pgTable, text } from "drizzle-orm/pg-core";

// Après chaque changement dans ce fichier : npx drizzle-kit push

export const profilTable = pgTable("profil", {
  id: integer().primaryKey(), // Une seule ligne, avec l'id 1
  title: text().notNull(),
  text: text().notNull(),
});

export const skillsTable = pgTable("skills", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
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
