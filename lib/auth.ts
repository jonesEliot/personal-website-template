"use server";

import { compare, hash } from "bcryptjs";
import { io } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

// Renvoie un message d'erreur, ou redirige si la connexion réussit
export async function login(
  _previousError: string | null,
  form: FormData,
): Promise<string | null> {
  const { LOGIN_USER, LOGIN_PASSWORD_HASH, SECRET } = process.env;
  if (!LOGIN_USER || !LOGIN_PASSWORD_HASH || !SECRET) {
    console.error("Login is not configured: run `npm run hash-password`");
    return "Login is not configured";
  }

  const user = String(form.get("login"));
  const password = String(form.get("password"));

  // Toujours vérifier le mot de passe, pour ne pas révéler si le login existe
  const passwordIsValid = await compare(password, LOGIN_PASSWORD_HASH);
  if (user !== LOGIN_USER || !passwordIsValid) {
    return "Wrong username or password";
  }

  // Cookie signé : "login;signature"
  const signature = await hash(SECRET + user, 10);
  const cookieStore = await cookies();
  cookieStore.set("session", `${user};${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 jours
  });

  redirect((await headers()).get("referer") ?? "/");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// Renvoie le login de l'utilisateur connecté, ou null
export async function getCurrentUser() {
  const { LOGIN_USER, SECRET } = process.env;
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  if (!session || !LOGIN_USER || !SECRET) return null;

  const [user, signature] = session.value.split(";");

  // Le coût est lu dans la signature : refuser tout autre coût que le nôtre (10),
  // sinon un faux cookie pourrait bloquer le serveur avec un calcul énorme
  if (user !== LOGIN_USER || !signature?.startsWith("$2b$10$")) return null;

  // bcryptjs lit l'heure : Next.js demande io() avant, pendant un rendu
  await io();
  const correct = await compare(SECRET + user, signature).catch(() => false);
  return correct ? user : null;
}
