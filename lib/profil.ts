"use server";

import { io, refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { profilTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

// Affiché tant que rien n'a été enregistré dans la base
const defaultProfil = {
  id: 1,
  title: "",
  subtitle: "",
  text: "Add your text here",
};

export async function getProfil() {
  await io(); // Lire la base à chaque visite, et pas pendant le build
  const rows = await db.select().from(profilTable);
  return rows[0] ?? defaultProfil;
}

export async function editTitle(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const subtitle = String(form.get("subtitle") ?? "").trim(); // Peut rester vide
  if (title) {
    // Crée la ligne la première fois, puis la modifie
    await db
      .insert(profilTable)
      .values({ ...defaultProfil, title, subtitle })
      .onConflictDoUpdate({ target: profilTable.id, set: { title, subtitle } });
  }

  refresh(); // Recharge la page pour afficher le nouveau texte
}

export async function editProfil(form: FormData) {
  if (!(await getCurrentUser())) redirect("/login");

  const text = String(form.get("text") ?? "").trim();
  if (text) {
    await db
      .insert(profilTable)
      .values({ ...defaultProfil, text })
      .onConflictDoUpdate({ target: profilTable.id, set: { text } });
  }

  refresh(); // Recharge la page pour afficher le nouveau texte
}
