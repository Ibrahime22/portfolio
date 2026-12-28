"use client";
import { useLangue } from "@/lib/langue";

export default function Hero() {
  const { t, c } = useLangue();
  const [prenom, ...nom] = c.name.split(" ");
  return (
    <section className="min-h-screen flex flex-col justify-end px-6 md:px-16 pb-20 pt-28 relative overflow-hidden">
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent opacity-[0.05] -top-24 -right-24 pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-accent opacity-[0.05] bottom-24 left-16 pointer-events-none" />

      <p className="font-mono text-[12px] tracking-[.15em] text-accent uppercase mb-5 opacity-0 animate-fade-up delay-200">{t.hero.kicker}</p>
      <h1 className="text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.05] tracking-[-0.03em] opacity-0 animate-fade-up delay-300">
        {prenom}
        <br />
        <span className="text-accent">{nom.join(" ")}</span>
      </h1>
      <p className="text-[clamp(1.05rem,2.2vw,1.35rem)] text-ink/80 mt-5 max-w-2xl leading-snug opacity-0 animate-fade-up delay-400">{t.hero.tagline}</p>
      <p className="font-mono text-[13px] text-muted mt-3 opacity-0 animate-fade-up delay-400">{t.hero.stack}</p>

      <div className="flex flex-wrap gap-3 mt-9 opacity-0 animate-fade-up delay-500">
        {t.hero.badges.map((b, i) => (
          <span key={i} className={`inline-flex items-center gap-2 font-mono text-[12px] px-4 py-1.5 rounded-full border ${i === 0 ? "bg-accent-light border-[#a8d9c0] text-accent" : "bg-surface border-ink/15 text-muted"}`}>
            {i === 0 && <span className="w-1.5 h-1.5 rounded-full bg-accent-mid pulse-dot inline-block" />}
            {b}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-10 opacity-0 animate-fade-up delay-600">
        <a href="#projects" className="px-7 py-3 bg-accent text-white rounded-lg text-sm font-medium hover:bg-[#145438] transition-all hover:-translate-y-0.5">{t.hero.projets}</a>
        <a href="#contact" className="px-7 py-3 border border-ink/20 text-ink rounded-lg text-sm bg-surface hover:border-accent transition-all hover:-translate-y-0.5">{t.hero.contacter}</a>
        <a href={c.github} target="_blank" rel="noopener noreferrer" className="px-7 py-3 border border-ink/20 text-ink rounded-lg text-sm bg-surface hover:border-accent transition-all hover:-translate-y-0.5">GitHub</a>
        <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="px-7 py-3 border border-ink/20 text-ink rounded-lg text-sm bg-surface hover:border-accent transition-all hover:-translate-y-0.5">LinkedIn</a>
      </div>
    </section>
  );
}
