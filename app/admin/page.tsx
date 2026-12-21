import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense, type ComponentProps, type ReactNode } from "react";
import Button from "@/components/Button";
import EditForm from "@/components/EditForm";
import HeroTitle from "@/components/HeroTitle";
import Section from "@/components/Section";
import { getCurrentUser, logout } from "@/lib/auth";
import { createStep, deleteStep, editStep, getParcours } from "@/lib/parcours";
import { editProfil, editTitle, getProfil } from "@/lib/profil";
import {
  createProject,
  deleteProject,
  editProject,
  getProjects,
} from "@/lib/projects";
import {
  createSkill,
  createSkillGroup,
  deleteSkill,
  deleteSkillGroup,
  editSkill,
  editSkillGroup,
  getSkillGroups,
} from "@/lib/skills";
import background from "@/public/pcb.svg";
import photo from "@/public/photo-no-bg.png";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

type ItemButtonsProps = {
  name: string;
  editAction: (form: FormData) => Promise<void>;
  deleteAction: () => Promise<void>;
  children: ReactNode;
};

// Les boutons de chaque élément d'une liste (children : les champs à modifier)
function ItemButtons(props: ItemButtonsProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2 text-sm">
      <EditForm name={props.name} action={props.editAction}>
        {props.children}
      </EditForm>
      <form action={props.deleteAction}>
        <Button type="submit" aria-label={`Supprimer ${props.name}`}>
          Supprimer
        </Button>
      </form>
    </div>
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

function TextArea({ label, ...props }: ComponentProps<"textarea"> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      {label}
      <textarea
        rows={4}
        className="rounded-lg border border-white/30 bg-white/10 px-3 py-2"
        {...props}
      />
    </label>
  );
}

function Select({ label, ...props }: ComponentProps<"select"> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      {label}
      <select
        className="rounded-lg border border-white/30 bg-white/10 px-3 py-2 [&>option]:text-indigo-950"
        {...props}
      />
    </label>
  );
}

async function AdminContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const profil = await getProfil();
  const skillGroups = await getSkillGroups();
  const projects = await getProjects();
  const parcours = await getParcours();

  return (
    <>
      {/* Se déconnecter : toujours visible, en face du menu */}
      <form action={logout} className="fixed top-4 left-4 z-50">
        <Button type="submit">Log out</Button>
      </form>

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
          <HeroTitle title={profil.title} subtitle={profil.subtitle} />
          <div className="mt-6">
            <EditForm name="le titre" action={editTitle}>
              <TextArea
                label="Titre (en grand)"
                name="title"
                rows={2}
                placeholder="Prénom Nom"
                defaultValue={profil.title}
                required
              />
              <TextArea
                label="Sous-titre (en petit, facultatif)"
                name="subtitle"
                rows={2}
                placeholder="Ex. : Étudiant ingénieur à l'ECAM"
                defaultValue={profil.subtitle}
              />
            </EditForm>
          </div>
        </div>

        {/* Flou progressif qui fond l'accueil dans la suite de la page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-indigo-950 backdrop-blur-md mask-t-from-40% mask-t-to-100% dark:to-black"
        />
      </section>

      <Section id="profil" title="Profil">
        <p className="mb-6 whitespace-pre-line">{profil.text}</p>
        <EditForm name="le profil" action={editProfil}>
          <TextArea label="Profil" name="text" defaultValue={profil.text} required />
        </EditForm>
      </Section>

      <Section id="skills" title="Skills">
        <div className="flex flex-col gap-12">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-4 flex flex-wrap items-center gap-4">
                <h3 className="font-mono text-sm font-bold tracking-[0.2em] text-indigo-300 uppercase">
                  {group.title}
                </h3>
                <div className="flex gap-2 text-sm">
                  <EditForm
                    name={`le groupe ${group.title}`}
                    action={editSkillGroup.bind(null, group.id)}
                  >
                    <Field label="Groupe" name="title" defaultValue={group.title} required />
                  </EditForm>
                  {/* Un groupe ne peut être supprimé que s'il est vide */}
                  {group.skills.length === 0 && (
                    <form action={deleteSkillGroup.bind(null, group.id)}>
                      <Button type="submit" aria-label={`Supprimer le groupe ${group.title}`}>
                        Supprimer
                      </Button>
                    </form>
                  )}
                </div>
              </div>

              <ul className="flex flex-wrap gap-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill.id}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2"
                  >
                    <span className="font-mono text-sm">{skill.title}</span>
                    <ItemButtons
                      name={skill.title}
                      editAction={editSkill.bind(null, skill.id)}
                      deleteAction={deleteSkill.bind(null, skill.id)}
                    >
                      <Field label="Titre" name="title" defaultValue={skill.title} required />
                      <Select label="Groupe" name="groupId" defaultValue={skill.groupId}>
                        {skillGroups.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.title}
                          </option>
                        ))}
                      </Select>
                    </ItemButtons>
                  </li>
                ))}
              </ul>

              <form
                action={createSkill.bind(null, group.id)}
                className="mt-4 flex flex-wrap items-end gap-4"
              >
                <Field label="Nouveau skill" name="title" required />
                <Button type="submit" aria-label={`Ajouter un skill dans ${group.title}`}>
                  Ajouter
                </Button>
              </form>
            </div>
          ))}
        </div>

        <form action={createSkillGroup} className="mt-12 flex flex-wrap items-end gap-4">
          <Field label="Nouveau groupe" name="title" required />
          <Button type="submit" aria-label="Ajouter un groupe">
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
                editAction={editProject.bind(null, project.id)}
                deleteAction={deleteProject.bind(null, project.id)}
              >
                <Field label="Titre" name="title" defaultValue={project.title} required />
                <Field label="Description" name="description" defaultValue={project.description} />
              </ItemButtons>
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
                editAction={editStep.bind(null, step.id)}
                deleteAction={deleteStep.bind(null, step.id)}
              >
                <Field label="Date" name="date" defaultValue={step.date} />
                <Field label="Titre" name="title" defaultValue={step.title} required />
                <Field label="Description" name="description" defaultValue={step.description} />
              </ItemButtons>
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
