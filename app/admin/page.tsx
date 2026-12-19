import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense, type ComponentProps } from "react";
import Button from "@/components/Button";
import Section from "@/components/Section";
import { getCurrentUser } from "@/lib/auth";
import { createStep, deleteStep, getParcours } from "@/lib/parcours";
import { createProject, deleteProject, getProjects } from "@/lib/projects";
import { createSkill, deleteSkill, getSkills } from "@/lib/skills";
import background from "@/public/pcb.svg";
import photo from "@/public/photo-no-bg.png";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

type ItemButtonsProps = {
  name: string;
  deleteAction: () => Promise<void>;
};

// Les boutons de chaque élément d'une liste ("Modifier" reste à configurer)
function ItemButtons({ name, deleteAction }: ItemButtonsProps) {
  return (
    <form action={deleteAction} className="mt-4 flex flex-wrap gap-2 text-sm">
      <Button aria-label={`Modifier ${name}`}>Modifier</Button>
      <Button type="submit" aria-label={`Supprimer ${name}`}>
        Supprimer
      </Button>
    </form>
  );
}

function Field({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      {label}
      <input
        className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
        {...props}
      />
    </label>
  );
}

async function AdminContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const skills = await getSkills();
  const projects = await getProjects();
  const parcours = await getParcours();

  return (
    <>
      {/* Parent : contient l'image de fond, la photo et le texte */}
      <section className="relative isolate grid min-h-svh grid-cols-1 overflow-hidden md:grid-cols-2">
        {/* Image de fond */}
        <Image
          src={background}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />

        {/* Moitié gauche : la photo */}
        <Image
          src={photo}
          alt="Photo de Eliot Jones"
          preload
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-[60svh] w-full self-end object-contain object-bottom md:h-svh"
        />

        {/* Moitié droite : le texte (au-dessus de la photo sur téléphone) */}
        <div className="order-first self-center px-8 pt-20 text-white md:order-none md:pt-0">
          <h1 className="text-[clamp(3rem,6vw,6rem)] font-bold leading-tight">
            add
            <br />
            your text
            <br />
            here
          </h1>
          <Button className="mt-6" aria-label="Modifier le titre">
            Modifier
          </Button>
        </div>

        {/* Flou progressif qui fond l'accueil dans la suite de la page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-indigo-950 backdrop-blur-md mask-t-from-40% mask-t-to-100% dark:to-black"
        />
      </section>

      <Section id="profil" title="Profil">
        <p>Add your text here</p>
        <Button className="mt-6" aria-label="Modifier le profil">
          Modifier
        </Button>
      </Section>

      <Section id="skills" title="Skills">
        <ul className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <li key={skill.id} className="rounded-xl bg-white/10 px-4 py-2">
              {skill.title}
              <ItemButtons
                name={skill.title}
                deleteAction={deleteSkill.bind(null, skill.id)}
              />
            </li>
          ))}
        </ul>
        <form action={createSkill} className="mt-6 flex flex-wrap items-end gap-4">
          <Field label="Titre" name="title" required />
          <Button type="submit" aria-label="Ajouter un skill">
            Ajouter
          </Button>
        </form>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="rounded-xl bg-white/10 p-6">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-2">{project.description}</p>
              <ItemButtons
                name={project.title}
                deleteAction={deleteProject.bind(null, project.id)}
              />
            </li>
          ))}
        </ul>
        <form action={createProject} className="mt-6 flex flex-wrap items-end gap-4">
          <Field label="Titre" name="title" required />
          <Field label="Description" name="description" />
          <Button type="submit" aria-label="Ajouter un project">
            Ajouter
          </Button>
        </form>
      </Section>

      <Section id="parcours" title="Parcours">
        <ol className="flex flex-col gap-8">
          {parcours.map((step) => (
            <li key={step.id} className="border-l-2 border-white/30 pl-6">
              <p className="text-sm text-white/70">{step.date}</p>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2">{step.description}</p>
              <ItemButtons
                name={step.title}
                deleteAction={deleteStep.bind(null, step.id)}
              />
            </li>
          ))}
        </ol>
        <form action={createStep} className="mt-6 flex flex-wrap items-end gap-4">
          <Field label="Date" name="date" />
          <Field label="Titre" name="title" required />
          <Field label="Description" name="description" />
          <Button type="submit" aria-label="Ajouter une étape">
            Ajouter
          </Button>
        </form>
      </Section>
    </>
  );
}

export default function Admin() {
  return (
    <main className="flex-1 bg-indigo-950 font-sans dark:bg-black">
      <Suspense>
        <AdminContent />
      </Suspense>
    </main>
  );
}
