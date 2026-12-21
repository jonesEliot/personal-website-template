type HeroTitleProps = {
  title: string;
  subtitle: string;
};

// Le texte de l'accueil : en grand (le nom), puis en petit (les études...)
export default function HeroTitle({ title, subtitle }: HeroTitleProps) {
  return (
    <>
      {title && (
        <h1 className="text-[clamp(3rem,6vw,6rem)] font-bold leading-tight whitespace-pre-line">
          {title}
        </h1>
      )}
      {subtitle && (
        <p className="mt-4 font-mono text-[clamp(1rem,1.6vw,1.5rem)] whitespace-pre-line text-indigo-300">
          {subtitle}
        </p>
      )}
    </>
  );
}
