"use server";

import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// Gardé en mémoire : revient à cette liste quand le serveur redémarre
const projects = [
  { id: 1, title: "Project 1", description: "Add your text here" },
  { id: 2, title: "Project 2", description: "Add your text here" },
  { id: 3, title: "Project 3", description: "Add your text here" },
];
let nextId = 4;

export async function getProjects() {
  await io(); // Lire la liste à chaque visite, et pas une seule fois au build
  return projects;
}

export async function createProject(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) projects.push({ id: nextId++, title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editProject(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const project = projects.find((project) => project.id === id);
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (project && title) Object.assign(project, { title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteProject(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  const index = projects.findIndex((project) => project.id === id);
  if (index !== -1) projects.splice(index, 1);

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
