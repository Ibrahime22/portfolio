"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";

export default function Experience() {
  const { t } = useLangue();
  return (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={2} section={t.sections[1]} titre={t.experience.titre} />
      <div className="relative pl-8">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-ink/15" />
        <div className="flex flex-col gap-10">
          {t.experience.postes.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="relative">
                <div className="absolute -left-[2.35rem] top-1.5 w-2 h-2 rounded-full bg-accent border-2 border-bg" />
                <p className="font-mono text-[11px] tracking-[.08em] text-accent mb-1.5">{p.period}</p>
                <p className="text-[16px] font-semibold text-ink">{p.title}</p>
                <p className="text-[13px] text-muted mb-3">{p.org}</p>
                <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-muted leading-[1.7] marker:text-accent-mid">
                  {p.points.map((x, j) => <li key={j}>{x}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
