"use client";
import { useLangue } from "@/lib/langue";
import Reveal from "./Reveal";

export default function Contact() {
  const { t, c } = useLangue();
  const links = [
    { href: `mailto:${c.email}`, label: t.contactSection.email, value: c.email, icon: "@" },
    { href: c.linkedin, label: "LinkedIn", value: "linkedin.com/in/ibrahima-diallo-31b52b160", icon: "in" },
    { href: c.github, label: "GitHub", value: "github.com/Ibrahime22", icon: "</>" },
  ];
  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">07 — {t.sections[6]}</p>
      </Reveal>
      <Reveal delay={80}>
        <div className="bg-ink rounded-2xl p-8 md:p-10 grid md:grid-cols-2 gap-10 items-center mt-4">
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-white leading-tight tracking-[-0.02em]">
              {t.contactSection.titre[0]}<br />{t.contactSection.titre[1]}
            </h2>
            <p className="text-[14px] text-white/60 mt-4 leading-[1.7]">{t.contactSection.texte}</p>
          </div>
          <div className="flex flex-col gap-3">
            {links.map((link, i) => (
              <a key={i} href={link.href} target={link.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 bg-white/[.06] border border-white/10 rounded-xl text-white text-sm hover:bg-white/10 hover:border-white/25 transition-all">
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-[12px] font-mono flex-shrink-0">{link.icon}</div>
                <div className="min-w-0">
                  <div className="text-[11px] text-white/45 font-mono leading-none mb-1">{link.label}</div>
                  <div className="text-[13px] break-all">{link.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
