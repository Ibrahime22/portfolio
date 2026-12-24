import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  const links = [
    {
      href: `mailto:${data.email}`,
      label: "Email",
      value: data.email,
      icon: "✉",
    },
    {
      href: data.linkedin,
      label: "LinkedIn",
      value: data.linkedin.replace("https://", ""),
      icon: "in",
    },
    {
      href: data.github,
      label: "GitHub",
      value: data.github.replace("https://", ""),
      icon: "⌥",
    },
  ];

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[.2em] uppercase text-accent mb-2">
          05 — Contact
        </p>
      </Reveal>
      <Reveal delay={80}>
        <div className="bg-ink rounded-2xl p-10 grid md:grid-cols-2 gap-10 items-center mt-4">
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-white leading-tight tracking-[-0.02em]">
              Construisons
              <br />
              quelque chose
              <br />
              ensemble.
            </h2>
            <p className="text-[14px] text-white/50 mt-4 leading-[1.7]">
              Je suis disponible pour un poste et ouvert à toute
              opportunité dans la région Ottawa–Gatineau.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 bg-white/[.06] border border-white/10 rounded-xl text-white text-sm hover:bg-white/10 hover:border-white/25 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-sm font-mono flex-shrink-0">
                  {link.icon}
                </div>
                <div>
                  <div className="text-[11px] text-white/40 font-mono leading-none mb-1">
                    {link.label}
                  </div>
                  <div className="text-[13px]">{link.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
