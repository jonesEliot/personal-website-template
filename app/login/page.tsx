import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { getCurrentUser, logout } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Login",
  robots: { index: false, follow: false },
};

async function LoginContent() {
  const user = await getCurrentUser();
  if (!user) {
    return <LoginForm />;
  }

  return (
    <form
      action={logout}
      className="flex w-full max-w-sm flex-col gap-6 rounded-xl bg-white/10 p-8"
    >
      <h1 className="text-3xl font-bold">Login</h1>
      <p>You are logged in as {user}.</p>
      <button
        type="submit"
        className="rounded-lg bg-white px-3 py-2 font-bold text-indigo-950 duration-200 hover:bg-gray-300"
      >
        Log out
      </button>
    </form>
  );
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
