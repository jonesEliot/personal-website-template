"use server";

import { and, eq, notExists } from "drizzle-orm";
import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { skillGroupsTable, skillsTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

// Les groupes, chacun avec la liste de ses skills
export async function getSkillGroups() {
  await io(); // Lire la base à chaque visite, et pas pendant le build
  const groups = await db
    .select()
    .from(skillGroupsTable)
    .orderBy(skillGroupsTable.id);
  const skills = await db.select().from(skillsTable).orderBy(skillsTable.id);

  return groups.map((group) => ({
    ...group,
    skills: skills.filter((skill) => skill.groupId === group.id),
  }));
}

export async function createSkillGroup(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) await db.insert(skillGroupsTable).values({ title });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editSkillGroup(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) {
    await db
      .update(skillGroupsTable)
      .set({ title })
      .where(eq(skillGroupsTable.id, id));
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteSkillGroup(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  // Seulement si le groupe est vide : ses skills n'auraient plus de groupe
  const skillsOfGroup = db
    .select()
    .from(skillsTable)
    .where(eq(skillsTable.groupId, id));
  await db
    .delete(skillGroupsTable)
    .where(and(eq(skillGroupsTable.id, id), notExists(skillsOfGroup)));

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

// Faux si le groupe n'existe plus (supprimé dans un autre onglet par exemple)
async function groupExists(id: number) {
  if (!Number.isInteger(id)) return false;
  const groups = await db
    .select()
    .from(skillGroupsTable)
    .where(eq(skillGroupsTable.id, id));
  return groups.length > 0;
}

export async function createSkill(groupId: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title && (await groupExists(groupId))) {
    await db.insert(skillsTable).values({ title, groupId });
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editSkill(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const groupId = Number(form.get("groupId")); // Le groupe choisi dans la liste
  if (title && (await groupExists(groupId))) {
    await db
      .update(skillsTable)
      .set({ title, groupId })
      .where(eq(skillsTable.id, id));
  }

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteSkill(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  await db.delete(skillsTable).where(eq(skillsTable.id, id));

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
