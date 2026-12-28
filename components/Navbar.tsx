"use client";
import { useState, useEffect } from "react";
import { useLangue } from "@/lib/langue";

export default function Navbar() {
  const { t, c, langue, changer } = useLangue();
  const [scrolled, setScrolled] = useState(false);
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const boutonLangue = (
    <div className="flex rounded-md border border-ink/15 overflow-hidden font-mono text-[11px]" role="group" aria-label="Langue / Language">
      {(["fr", "en"] as const).map((l) => (
        <button key={l} type="button" onClick={() => changer(l)} aria-pressed={langue === l}
          className={`px-2.5 py-1 transition-colors ${langue === l ? "bg-ink text-white" : "bg-surface text-muted hover:text-ink"}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || ouvert ? "bg-bg/95 backdrop-blur-md border-b border-ink/10" : "bg-transparent"}`}>
      <div className="h-14 flex items-center justify-between px-6 md:px-8 gap-4">
        <a href="#" className="flex items-center gap-2.5" aria-label={c.name}>
          <span className="w-8 h-8 rounded-lg bg-accent text-white text-[12px] font-semibold flex items-center justify-center">{c.initials}</span>
          <span className="text-[14px] font-semibold text-ink hidden sm:inline">{c.name}</span>
        </a>

        <ul className="hidden lg:flex gap-7 list-none">
          {t.nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-[13px] text-muted hover:text-ink transition-colors">{n.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {boutonLangue}
          <a href={`mailto:${c.email}`} className="hidden sm:inline-block font-mono text-[12px] px-4 py-1.5 bg-accent text-white rounded-md hover:bg-[#145438] transition-colors">
            {t.contact}
          </a>
          <button type="button" className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-md border border-ink/15 bg-surface"
            aria-expanded={ouvert} aria-label="Menu" onClick={() => setOuvert(!ouvert)}>
            <span className={`block w-4 h-px bg-ink transition-transform ${ouvert ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block w-4 h-px bg-ink transition-transform ${ouvert ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      {ouvert && (
        <ul className="lg:hidden list-none px-6 pb-5 flex flex-col gap-1">
          {t.nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOuvert(false)} className="block py-2.5 text-[15px] text-ink border-b border-ink/10">{n.label}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
