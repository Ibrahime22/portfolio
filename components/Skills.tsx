import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          02 — Compétences
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] mb-12">
          Technologies &amp; outils
        </h2>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-5">
        {data.skillGroups.map((group, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="bg-surface border border-ink/10 rounded-2xl p-6 hover:border-accent transition-all duration-200 hover:-translate-y-1 h-full">
              <p className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-4">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, j) => (
                  <span
                    key={j}
                    className={`text-[12px] px-3 py-1 rounded-md font-mono border ${
                      skill.featured
                        ? "bg-accent-light border-[#a8d9c0] text-accent"
                        : "bg-surface2 border-ink/10 text-ink"
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
