"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },{href: "/sport", label: "Sport"}
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed right-4 top-4 z-50 text-black-900 dark:text-zinc-100"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-10 w-12 flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-gray-300 dark:bg-zinc-800 duration-200"
      >
        <span className="h-0.5 w-6 rounded-full bg-white " />
        <span className="h-0.5 w-6 rounded-full bg-white" />
        <span className="h-0.5 w-6 rounded-full bg-white" />
      </button>

        <div
            className={`absolute right-0 top-full pt-2 duration-300 ${
                open ? "visible opacity-100" : "invisible opacity-0"
            }`}
            >
          <ul className="flex min-w-32 flex-col rounded-xl  p-2 bg/100 ">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 hover:bg-gray-300 dark:hover:bg-zinc-700 duration-200 text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
    </nav>
  );
}