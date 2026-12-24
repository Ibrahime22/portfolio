"use client";
import { useState, useEffect } from "react";
import { data } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-8 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <span className="font-mono text-[13px] text-accent tracking-wide">
        // portfolio
      </span>

      <ul className="hidden md:flex gap-8 list-none">
        {["À propos", "Compétences", "Projets", "Formation", "Contact"].map(
          (label, i) => {
            const hrefs = ["#about", "#skills", "#projects", "#education", "#contact"];
            return (
              <li key={i}>
                <a
                  href={hrefs[i]}
                  className="text-[13px] text-muted hover:text-ink transition-colors"
                >
                  {label}
                </a>
              </li>
            );
          }
        )}
      </ul>

      <a
        href={`mailto:${data.email}`}
        className="font-mono text-[12px] px-4 py-1.5 bg-accent text-white rounded-md hover:bg-[#145438] transition-colors"
      >
        Me contacter
      </a>
    </nav>
  );
}
