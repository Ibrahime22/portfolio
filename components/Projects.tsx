"use client";
import { data } from "@/lib/data";
import Reveal from "./Reveal";
import Image from "next/image";

export default function Projects() {
  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          03 — Projets
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] mb-12">
          Ce que j&apos;ai construit
        </h2>
      </Reveal>
      <div className="flex flex-col gap-4">
        {data.projects.map((project, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="bg-surface border border-ink/10 rounded-2xl overflow-hidden hover:border-accent-mid transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,107,74,0.07)] group cursor-default">
              {project.image && (
                <div className="relative w-full h-48 overflow-hidden">
                  <Image src={project.image} alt={project.name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                </div>
              )}
              <div className="p-7 grid grid-cols-[1fr_auto] gap-4 items-start">
                <div>
                  <p className="font-mono text-[11px] text-hint mb-2">{project.num}</p>
                  <p className="text-[17px] font-semibold text-ink mb-2 tracking-[-0.01em]">{project.name}</p>
                  <p className="text-[13.5px] text-muted leading-[1.7]">{project.description}</p>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-[13px] font-mono text-accent hover:underline">
                      Voir le code sur GitHub
                    </a>
                  )}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.techs.map((tech, j) => (
                      <span key={j} className={`text-[12px] px-3 py-1 rounded-md font-mono border ${project.featuredTechs.includes(tech) ? "bg-accent-light border-[#a8d9c0] text-accent" : "bg-surface2 border-ink/10 text-ink"}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Code source de ${project.name} sur GitHub`} title="Code source sur GitHub"
                    className="text-[20px] text-hint group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200 pt-1">
                    ↗
                  </a>
                ) : (
                  <div className="text-[20px] text-hint group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200 pt-1">
                    ↗
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
