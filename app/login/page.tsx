import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  robots: { index: false, follow: false },
};

export default function Login() {
  return (
    <main className="flex flex-1 items-center justify-center bg-indigo-950 px-8 py-24 font-sans text-white dark:bg-black">
      <form className="flex w-full max-w-sm flex-col gap-6 rounded-xl bg-white/10 p-8">
        <h1 className="text-3xl font-bold">Login</h1>

        <label className="flex flex-col gap-2">
          Email
          <input
            type="email"
            autoComplete="email"
            className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2">
          Password
          <input
            type="password"
            autoComplete="current-password"
            className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
          />
        </label>

        {/* Passer en type="submit" quand la logique de connexion sera prête */}
        <button
          type="button"
          className="rounded-lg bg-white px-3 py-2 font-bold text-indigo-950 duration-200 hover:bg-gray-300"
        >
          Log in
        </button>
      </form>
    </main>
  );
}
