import { data } from "@/lib/data";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-end px-8 md:px-16 pb-20 relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent opacity-[0.05] -top-24 -right-24 pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-accent opacity-[0.05] bottom-24 left-16 pointer-events-none" />

      <p className="font-mono text-[12px] tracking-[.15em] text-accent uppercase mb-5 opacity-0 animate-fade-up delay-200">
        Développeur logiciel junior · Ottawa
      </p>

      <h1 className="text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.05] tracking-[-0.03em] opacity-0 animate-fade-up delay-300">
        {data.name.split(" ")[0]}
        <br />
        <span className="text-accent">{data.name.split(" ").slice(1).join(" ")}</span>
      </h1>

      <p className="text-[clamp(1rem,2.5vw,1.3rem)] font-light text-muted mt-4 opacity-0 animate-fade-up delay-400">
        Python · JavaScript · React · Node.js · SQL · Azure AI
      </p>

      {/* Pills */}
      <div className="flex flex-wrap gap-3 mt-10 opacity-0 animate-fade-up delay-500">
        <span className="inline-flex items-center gap-2 font-mono text-[12px] px-4 py-1.5 rounded-full bg-accent-light border border-[#a8d9c0] text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-mid pulse-dot inline-block" />
          Disponible — {data.jobRef}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[12px] px-4 py-1.5 rounded-full bg-surface border border-ink/15 text-muted">
          📍 {data.location}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[12px] px-4 py-1.5 rounded-full bg-surface border border-ink/15 text-muted">
          🇫🇷 🇬🇧 Bilingue FR / EN
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[12px] px-4 py-1.5 rounded-full bg-surface border border-ink/15 text-muted">
          DEC La Cité · B.Sc. Génie Info
        </span>
      </div>

      {/* CTAs */}
      <div className="flex gap-4 mt-10 opacity-0 animate-fade-up delay-600">
        <a
          href="#projects"
          className="px-7 py-3 bg-accent text-white rounded-lg text-sm font-medium hover:bg-[#145438] transition-all hover:-translate-y-0.5"
        >
          Voir mes projets
        </a>
        <a
          href="#contact"
          className="px-7 py-3 border border-ink/20 text-ink rounded-lg text-sm bg-surface hover:border-accent transition-all hover:-translate-y-0.5"
        >
          Me contacter
        </a>
      </div>
    </section>
  );
}
