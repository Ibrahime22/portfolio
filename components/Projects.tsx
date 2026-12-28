"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";
import Titre from "./Titre";
import Image from "next/image";

export default function Projects() {
  const { t } = useLangue();
  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Titre num={3} section={t.sections[2]} titre={t.projects.titre} />
      <div className="flex flex-col gap-5">
        {t.projects.liste.map((project, i) => (
          <Reveal key={i} delay={i * 60}>
            <article className={`bg-surface border rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-[0_8px_32px_rgba(26,107,74,0.07)] ${i === 0 ? "border-accent/40" : "border-ink/10 hover:border-accent-mid"}`}>
              {project.image && (
                <div className={`relative w-full overflow-hidden border-b border-ink/10 ${i === 0 ? "h-64" : "h-48"}`}>
                  <Image src={project.image} alt={project.name} fill sizes="(max-width: 900px) 100vw, 900px" className="object-cover object-top" />
                </div>
              )}
              <div className="p-7">
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-mono text-[11px] text-hint">{String(i + 1).padStart(2, "0")}</p>
                  {project.note && <span className="font-mono text-[11px] text-muted border border-ink/10 rounded px-2 py-0.5">{project.note}</span>}
                </div>
                <h3 className="text-[17px] font-semibold text-ink mb-2 tracking-[-0.01em]">{project.name}</h3>
                <p className="text-[14px] text-muted leading-[1.7]">{project.description}</p>
                {project.points && (
                  <ul className="list-disc pl-5 mt-3 space-y-1.5 text-[14px] text-muted leading-[1.7] marker:text-accent-mid">
                    {project.points.map((x, j) => <li key={j}>{x}</li>)}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.techs.map((tech, j) => (
                    <span key={j} className={`text-[12px] px-3 py-1 rounded-md font-mono border ${project.featuredTechs.includes(tech) ? "bg-accent-light border-[#a8d9c0] text-accent" : "bg-surface2 border-ink/10 text-ink"}`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
                  {project.etude && (
                    <a href={project.etude} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-[13px] font-medium hover:bg-[#145438] transition-colors">
                      {t.projects.etude} <span aria-hidden="true">→</span>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-2 text-[13px] font-medium text-accent hover:underline">
                      {t.projects.code} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
