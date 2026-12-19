"use server";

import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// Gardé en mémoire : revient à cette liste quand le serveur redémarre
const skills = [
  { id: 1, title: "Skill 1" },
  { id: 2, title: "Skill 2" },
  { id: 3, title: "Skill 3" },
  { id: 4, title: "Skill 4" },
];
let nextId = 5;

export async function getSkills() {
  await io(); // Lire la liste à chaque visite, et pas une seule fois au build
  return skills;
}

export async function createSkill(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) skills.push({ id: nextId++, title });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editSkill(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const skill = skills.find((skill) => skill.id === id);
  const title = String(form.get("title") ?? "").trim();
  if (skill && title) Object.assign(skill, { title });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteSkill(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  const index = skills.findIndex((skill) => skill.id === id);
  if (index !== -1) skills.splice(index, 1);

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
