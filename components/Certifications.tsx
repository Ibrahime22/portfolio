"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";

export default function Certifications() {
  const { t } = useLangue();
  return (
    <section id="certifications" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={5} section={t.sections[4]} titre={t.certifications.titre} />
      <div className="grid gap-4">
        {t.certifications.liste.map((cert, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="bg-surface border border-ink/10 rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[15px] font-semibold text-ink">{cert.titre}</p>
                <span className="font-mono text-[11px] text-accent">{cert.date}</span>
              </div>
              <p className="text-[13px] text-muted mt-1">{cert.org}</p>
              {cert.details && (
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mt-4 text-[13px] text-muted list-disc pl-5 marker:text-accent-mid">
                  {cert.details.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
