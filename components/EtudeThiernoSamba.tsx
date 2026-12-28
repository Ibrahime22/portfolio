"use client";
import Image from "next/image";
import { useLangue } from "@/lib/langue";
import { etude } from "@/lib/etude";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import Schema from "./Schema";

const GITHUB = "https://github.com/Ibrahime22/reunion-mensuelle";

function Section({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-14 border-t border-ink/10">
      <Reveal><h2 className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.02em] mb-6">{titre}</h2></Reveal>
      <Reveal delay={60}>{children}</Reveal>
    </section>
  );
}

export default function EtudeThiernoSamba() {
  const { langue, c } = useLangue();
  const e = etude[langue];
  const ecrans = e.fonctions.captures.filter((x) => !x.telephone);
  const telephones = e.fonctions.captures.filter((x) => x.telephone);
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <header className="max-w-4xl mx-auto px-6 pb-12">
          <a href="/#projects" className="text-[13px] text-accent hover:underline">{e.retour}</a>
          <p className="font-mono text-[12px] tracking-[.15em] text-accent uppercase mt-8 mb-3">{e.kicker}</p>
          <h1 className="text-[clamp(1.9rem,4.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{e.titre}</h1>
          <p className="text-[16px] text-muted leading-[1.75] mt-5 max-w-3xl">{e.resume}</p>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {e.faits.map((f) => (
              <div key={f.label} className="bg-surface border border-ink/10 rounded-xl p-4">
                <dt className="font-mono text-[11px] text-hint uppercase tracking-[.08em]">{f.label}</dt>
                <dd className="text-[14px] text-ink mt-1 font-medium">{f.valeur}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-accent text-white rounded-lg text-sm font-medium hover:bg-[#145438] transition-colors">{e.liens.code} ↗</a>
            <a href="/#projects" className="px-6 py-3 border border-ink/20 rounded-lg text-sm bg-surface hover:border-accent transition-colors">{e.liens.projet}</a>
          </div>
          <div className="relative mt-10 rounded-2xl overflow-hidden border border-ink/10 shadow-[0_12px_40px_rgba(26,26,24,0.08)]">
            <Image src="/thierno-samba/seance-emargement.jpg" alt={e.fonctions.captures[0].legende} width={1400} height={787} priority className="w-full h-auto" />
          </div>
        </header>

        <Section titre={e.contexte.titre}>
          <div className="space-y-4 text-[15px] text-muted leading-[1.85] max-w-3xl">
            {e.contexte.paragraphes.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Section>

        <Section titre={e.fonctions.titre}>
          <p className="text-[14px] text-hint mb-6">{e.fonctions.intro}</p>
          <div className="grid md:grid-cols-2 gap-6">
            {ecrans.slice(1).map((x) => (
              <figure key={x.src}>
                <div className="rounded-xl overflow-hidden border border-ink/10 bg-surface">
                  <Image src={x.src} alt={x.legende} width={1400} height={787} className="w-full h-auto" />
                </div>
                <figcaption className="text-[13px] text-muted mt-2 leading-[1.6]">{x.legende}</figcaption>
              </figure>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
            {telephones.map((x) => (
              <figure key={x.src}>
                <div className="rounded-[22px] overflow-hidden border-[6px] border-ink bg-ink">
                  <Image src={x.src} alt={x.legende} width={520} height={1125} className="w-full h-auto" />
                </div>
                <figcaption className="text-[12.5px] text-muted mt-2 leading-[1.5]">{x.legende}</figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section titre={e.architecture.titre}>
          <p className="text-[15px] text-muted leading-[1.8] mb-6 max-w-3xl">{e.architecture.intro}</p>
          <div className="bg-surface border border-ink/10 rounded-2xl p-4 md:p-6"><Schema s={e.architecture.schema} /></div>
          <ul className="list-disc pl-5 mt-6 space-y-2 text-[14.5px] text-muted leading-[1.75] marker:text-accent-mid">
            {e.architecture.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </Section>

        <Section titre={e.defis.titre}>
          <div className="grid gap-4">
            {e.defis.liste.map((d) => (
              <div key={d.titre} className="bg-surface border border-ink/10 rounded-2xl p-6 grid md:grid-cols-[1fr_1.4fr] gap-4">
                <div>
                  <p className="text-[15px] font-semibold text-ink">{d.titre}</p>
                  <p className="text-[13.5px] text-muted mt-1 leading-[1.65]">{d.texte}</p>
                </div>
                <p className="text-[14px] text-ink/85 leading-[1.7] md:border-l md:border-ink/10 md:pl-5">{d.solution}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section titre={e.qualite.titre}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {e.qualite.chiffres.map((q) => (
              <div key={q.label} className="bg-surface border border-ink/10 rounded-xl p-5">
                <div className="text-[2rem] font-semibold text-accent tracking-[-0.03em]">{q.valeur}</div>
                <div className="text-[12px] text-hint font-mono mt-1 leading-snug">{q.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[15px] text-muted leading-[1.8] mt-6 max-w-3xl">{e.qualite.texte}</p>
        </Section>

        <Section titre={e.resultats.titre}>
          <ul className="list-disc pl-5 space-y-2 text-[15px] text-muted leading-[1.8] marker:text-accent-mid max-w-3xl">
            {e.resultats.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </Section>

        <Section titre={e.technos.titre}>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {e.technos.groupes.map((g) => (
              <div key={g.nom} className="bg-surface border border-ink/10 rounded-xl p-5">
                <p className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-3">{g.nom}</p>
                <ul className="space-y-1 text-[13.5px] text-ink">{g.liste.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section titre={e.appris.titre}>
          <p className="text-[15px] text-muted leading-[1.85] max-w-3xl">{e.appris.texte}</p>
        </Section>

        <section className="max-w-4xl mx-auto px-6 pb-24">
          <div className="bg-ink rounded-2xl p-8 md:p-10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-white text-[18px] font-semibold">{e.fin}</p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${c.email}`} className="px-6 py-3 bg-accent text-white rounded-lg text-sm font-medium hover:bg-[#145438]">{c.email}</a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-white/25 text-white rounded-lg text-sm hover:bg-white/10">GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
