import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          04 — Formation
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] mb-12">
          Parcours académique
        </h2>
      </Reveal>

      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-ink/15" />

        <div className="flex flex-col gap-10">
          {data.education.map((edu, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="relative">
                {/* Dot */}
                <div className="absolute -left-[2.35rem] top-1.5 w-2 h-2 rounded-full bg-accent border-2 border-bg" />

                <p className="font-mono text-[11px] tracking-[.08em] text-accent mb-1.5">
                  {edu.period}
                </p>
                <p className="text-[16px] font-semibold text-ink mb-1">
                  {edu.degree}
                </p>
                <p className="text-[13px] text-muted mb-4">{edu.school}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.tags.map((tag, j) => (
                    <span
                      key={j}
                      className={`text-[12px] px-3 py-1 rounded-md font-mono border ${
                        j < 5
                          ? "bg-accent-light border-[#a8d9c0] text-accent"
                          : "bg-surface2 border-ink/10 text-ink"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
