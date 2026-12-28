import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { LangueProvider } from "@/lib/langue";

const titre = "Ibrahima Diallo — Développeur logiciel et technicien informatique";
const description =
  "Développeur logiciel et technicien informatique bilingue (FR/EN) à Gatineau–Ottawa : C# / .NET, JavaScript, Java, SQL, Docker, Microsoft 365. Projets, expérience et certifications.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ibrahima-diallo.vercel.app"),
  title: titre,
  description,
  authors: [{ name: "Ibrahima Diallo" }],
  openGraph: {
    title: titre,
    description,
    url: "https://portfolio-ibrahima-diallo.vercel.app",
    siteName: "Ibrahima Diallo",
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: titre }],
  },
  twitter: { card: "summary_large_image", title: titre, description, images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LangueProvider>{children}</LangueProvider>
        <Analytics />
      </body>
    </html>
  );
}
