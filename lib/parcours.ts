"use server";

import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// Gardé en mémoire : revient à cette liste quand le serveur redémarre
const parcours = [
  { id: 1, date: "Year - Year", title: "Step 1", description: "Add your text here" },
  { id: 2, date: "Year - Year", title: "Step 2", description: "Add your text here" },
];
let nextId = 3;

export async function getParcours() {
  await io(); // Lire la liste à chaque visite, et pas une seule fois au build
  return parcours;
}

export async function createStep(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const date = String(form.get("date") ?? "").trim();
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (title) parcours.push({ id: nextId++, date, title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function editStep(id: number, form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const step = parcours.find((step) => step.id === id);
  const date = String(form.get("date") ?? "").trim();
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (step && title) Object.assign(step, { date, title, description });

  refresh(); // Recharge la page pour afficher la nouvelle liste
}

export async function deleteStep(id: number) {
  if (!(await getCurrentUser())) redirect("/login");

  const index = parcours.findIndex((step) => step.id === id);
  if (index !== -1) parcours.splice(index, 1);

  refresh(); // Recharge la page pour afficher la nouvelle liste
}
