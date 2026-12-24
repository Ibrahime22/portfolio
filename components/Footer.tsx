import { data } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="text-center py-8 text-[12px] text-hint font-mono border-t border-ink/10">
      © {new Date().getFullYear()} · {data.name} · {data.role} · Canada
    </footer>
  );
}
