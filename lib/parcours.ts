"use server";

import { eq } from "drizzle-orm";
import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { parcoursTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function getParcours() {
  await io(); // Lire la base à chaque visite, et pas pendant le build
  return await db.select().from(parcoursTable).orderBy(parcoursTable.id);
}

export async function createStep(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const date = String(form.get("date") ?? "").trim();
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) await db.insert(parcoursTable).values({ date, title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editStep(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const date = String(form.get("date") ?? "").trim();
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) {
    await db
      .update(parcoursTable)
      .set({ date, title, description })
      .where(eq(parcoursTable.id, id));
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteStep(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  await db.delete(parcoursTable).where(eq(parcoursTable.id, id));

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
