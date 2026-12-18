import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-8 py-20 text-white">
      <h2 className="mb-8 text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
