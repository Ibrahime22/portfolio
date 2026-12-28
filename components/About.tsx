"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";

export default function About() {
  const { t } = useLangue();
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={1} section={t.sections[0]} titre={<>{t.about.titre[0]}<br />{t.about.titre[1]}</>} />
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Reveal delay={120}>
          <div className="space-y-4 text-[15px] text-muted leading-[1.85]">
            {t.about.paragraphes.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="grid grid-cols-2 gap-3">
            {t.about.stats.map((s, i) => (
              <div key={i} className="bg-surface border border-ink/10 rounded-xl p-5">
                <div className="text-[2rem] font-semibold text-accent tracking-[-0.03em]">{s.value}</div>
                <div className="text-[12px] text-hint font-mono mt-1 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
