import type { Metadata } from "next";
import EtudeThiernoSamba from "@/components/EtudeThiernoSamba";

export const metadata: Metadata = {
  title: "Étude de cas — Logiciel Thierno Samba · Ibrahima Diallo",
  description: "Logiciel complet de gestion de réunion mensuelle pour une association : C# / .NET, JavaScript, SQLite, Docker, Oracle Cloud. Contexte, architecture, défis, tests et résultats.",
  openGraph: { images: [{ url: "/thierno-samba/seance-emargement.jpg", width: 1400, height: 787 }] },
};

export default function Page() {
  return <EtudeThiernoSamba />;
}
