"use client";

import { useActionState, useLayoutEffect, useRef } from "react";
import { login } from "@/lib/auth";

export default function LoginForm() {
  const [error, formAction, pending] = useActionState(login, null);
  const formRef = useRef<HTMLFormElement>(null);

  // Next.js garde la page en mémoire après la redirection : vider le mot de passe
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => form?.reset();
  }, []);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex w-full max-w-sm flex-col gap-6 rounded-xl bg-white/10 p-8"
    >
      <h1 className="text-3xl font-bold">Login</h1>

      <label className="flex flex-col gap-2">
        Username
        <input
          type="text"
          name="login"
          required
          autoComplete="username"
          autoCapitalize="none"
          className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-2">
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-white px-3 py-2 font-bold text-indigo-950 duration-200 hover:bg-gray-300 disabled:opacity-50"
      >
        Log in
      </button>

      <p role="status" className="text-red-300">
        {error}
      </p>
    </form>
  );
}
