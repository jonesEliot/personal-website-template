import Image from "next/image";
import photo from "@/public/photo-no-bg.png";
import background from "@/public/pcb.svg";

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
        <h1 className="order-first self-center px-8 pt-20 text-[clamp(3rem,6vw,6rem)] font-bold leading-tight text-white md:order-none md:pt-0">
          add
          <br />
          your text
          <br />
          here
        </h1>
      </section>
    </main>
  );
}
