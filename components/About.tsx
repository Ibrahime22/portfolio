import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          01 — À propos
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] mb-12">
          Passionné par le code,
          <br />
          engagé pour l&apos;impact
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Reveal delay={120}>
          <div className="space-y-4 text-[15px] text-muted leading-[1.85]">
            {data.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="grid grid-cols-2 gap-3">
            {data.stats.map((s, i) => (
              <div
                key={i}
                className="bg-surface border border-ink/10 rounded-xl p-5"
              >
                <div className="text-[2rem] font-semibold text-accent tracking-[-0.03em]">
                  {s.value}
                </div>
                <div className="text-[12px] text-hint font-mono mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
