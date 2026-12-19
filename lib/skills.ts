"use server";

import { eq } from "drizzle-orm";
import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { skillsTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function getSkills() {
  await io(); // Lire la base à chaque visite, et pas pendant le build
  return await db.select().from(skillsTable).orderBy(skillsTable.id);
}

export async function createSkill(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) await db.insert(skillsTable).values({ title });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editSkill(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) {
    await db.update(skillsTable).set({ title }).where(eq(skillsTable.id, id));
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteSkill(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  await db.delete(skillsTable).where(eq(skillsTable.id, id));

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
