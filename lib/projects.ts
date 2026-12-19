"use server";

import { eq } from "drizzle-orm";
import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { projectsTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function getProjects() {
  await io(); // Lire la base à chaque visite, et pas pendant le build
  return await db.select().from(projectsTable).orderBy(projectsTable.id);
}

export async function createProject(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) await db.insert(projectsTable).values({ title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editProject(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) {
    await db
      .update(projectsTable)
      .set({ title, description })
      .where(eq(projectsTable.id, id));
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteProject(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  await db.delete(projectsTable).where(eq(projectsTable.id, id));

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
