import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ibrahima Diallo — Développeur logiciel junior",
  description:
    "Portfolio de Ibrahima Diallo, développeur logiciel junior basé à Ottawa. Spécialisé en Python, JavaScript, React, Node.js et Azure AI.",
  openGraph: {
    title: "Ibrahima Diallo — Développeur logiciel junior",
    description: "Portfolio professionnel — Ottawa / Gatineau",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
