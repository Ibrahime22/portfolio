import Reveal from "./Reveal";

/** En-tête de section : numéro, nom de la section et titre. */
export default function Titre({ num, section, titre }: { num: number; section: string; titre: React.ReactNode }) {
  return (
    <>
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          {String(num).padStart(2, "0")} — {section}
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] mb-12">{titre}</h2>
      </Reveal>
    </>
  );
}
