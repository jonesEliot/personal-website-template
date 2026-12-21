import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Login",
  robots: { index: false, follow: false },
};

async function LoginContent() {
  // Déjà connecté : pas besoin du formulaire, direction l'admin
  if (await getCurrentUser()) redirect("/admin");

  return <LoginForm />;
}

export default function Login() {
  return (
    <main className="flex flex-1 items-center justify-center bg-indigo-950 px-8 py-24 font-sans text-white dark:bg-black">
      <Suspense fallback={<p>Loading...</p>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
