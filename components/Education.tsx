"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";

export default function Education() {
  const { t } = useLangue();
  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={6} section={t.sections[5]} titre={t.education.titre} />
      <div className="grid md:grid-cols-2 gap-5">
        {t.education.liste.map((edu, i) => (
          <Reveal key={i} delay={i * 80}>
            <div className="bg-surface border border-ink/10 rounded-2xl p-6 h-full">
              <p className="font-mono text-[11px] tracking-[.08em] text-accent mb-1.5">{edu.period}</p>
              <p className="text-[16px] font-semibold text-ink mb-1">{edu.degree}</p>
              <p className="text-[13px] text-muted">{edu.school}</p>
              {edu.note && <p className="text-[13px] text-ink mt-2">{edu.note}</p>}
              <div className="flex flex-wrap gap-2 mt-4">
                {edu.tags.map((tag, j) => (
                  <span key={j} className="text-[12px] px-3 py-1 rounded-md font-mono border bg-surface2 border-ink/10 text-ink">{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
