"use client";
import { useLangue } from "@/lib/langue";

export default function Footer() {
  const { t, c } = useLangue();
  return (
    <footer className="text-center py-8 px-6 text-[12px] text-hint font-mono border-t border-ink/10">
      © {new Date().getFullYear()} · {c.name} · {t.footer}
    </footer>
  );
}
