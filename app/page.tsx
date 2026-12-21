import Image from "next/image";
import { Suspense } from "react";
import photo from "@/public/photo-no-bg.png";
import background from "@/public/pcb.svg";
import HeroTitle from "@/components/HeroTitle";
import Section from "@/components/Section";
import { getParcours } from "@/lib/parcours";
import { getProfil } from "@/lib/profil";
import { getProjects } from "@/lib/projects";
import { getSkillGroups } from "@/lib/skills";

async function Title() {
  const profil = await getProfil();
  return <HeroTitle title={profil.title} subtitle={profil.subtitle} />;
}

async function Sections() {
  const profil = await getProfil();
  const skillGroups = await getSkillGroups();
  const projects = await getProjects();
  const parcours = await getParcours();

  return (
    <>
      <Section id="profil" title="Profil">
        <p className="whitespace-pre-line">{profil.text}</p>
      </Section>

      <Section id="skills" title="Skills">
        <div className="flex flex-col gap-10">
          {/* Les groupes vides ne s'affichent pas */}
          {skillGroups
            .filter((group) => group.skills.length > 0)
            .map((group) => (
              <div key={group.id}>
                <h3 className="mb-4 font-mono text-sm font-bold tracking-[0.2em] text-indigo-300 uppercase">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 font-mono text-sm"
                    >
                      {skill.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="rounded-xl bg-white/10 p-6">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-2">{project.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="parcours" title="Parcours">
        <ol className="flex flex-col gap-8">
          {parcours.map((step) => (
            <li key={step.id} className="border-l-2 border-white/30 pl-6">
              <p className="text-sm text-white/70">{step.date}</p>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

export default function Home() {
  return (
    <main className="flex-1 bg-indigo-950 font-sans dark:bg-black">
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
          <Suspense>
            <Title />
          </Suspense>
        </div>

        {/* Flou progressif qui fond l'accueil dans la suite de la page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-indigo-950 backdrop-blur-md mask-t-from-40% mask-t-to-100% dark:to-black"
        />
      </section>

      <Suspense>
        <Sections />
      </Suspense>
    </main>
  );
}
