"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";

export default function Skills() {
  const { t } = useLangue();
  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={4} section={t.sections[3]} titre={t.skills.titre} />
      <div className="grid sm:grid-cols-2 gap-5">
        {t.skills.groupes.map((group, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="bg-surface border border-ink/10 rounded-2xl p-6 h-full">
              <p className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-4">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, j) => (
                  <span key={j} className={`text-[12px] px-3 py-1 rounded-md font-mono border ${skill.featured ? "bg-accent-light border-[#a8d9c0] text-accent" : "bg-surface2 border-ink/10 text-ink"}`}>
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
