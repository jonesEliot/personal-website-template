"use server";

import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// Gardé en mémoire : revient à ces textes quand le serveur redémarre
const profil = {
  title: "add\nyour text\nhere",
  text: "Add your text here",
};

export async function getProfil() {
  await io(); // Lire les textes à chaque visite, et pas une seule fois au build
  return profil;
}

export async function editTitle(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  if (title) profil.title = title;

  refresh(); // Recharge la page pour afficher le nouveau texte
}

export async function editProfil(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const text = String(form.get("text") ?? "").trim();
  if (text) profil.text = text;

  refresh(); // Recharge la page pour afficher le nouveau texte
}
