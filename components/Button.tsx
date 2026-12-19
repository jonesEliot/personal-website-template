import type { ComponentProps } from "react";

// Bouton de base : accepte les mêmes props qu'un <button> (onClick, type, disabled...)
export default function Button({
  type = "button",
  className = "",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={`rounded-lg bg-white px-3 py-2 font-bold text-indigo-950 duration-200 hover:bg-gray-300 disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
