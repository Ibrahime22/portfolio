"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { contenu, commun, Langue } from "./data";

type Valeur = { langue: Langue; changer: (l: Langue) => void; t: (typeof contenu)["fr"]; c: typeof commun };
const Contexte = createContext<Valeur | null>(null);

/** Français par défaut ; ?lang=en, le choix gardé ou la langue du navigateur passent à l'anglais. */
export function LangueProvider({ children }: { children: ReactNode }) {
  const [langue, setLangue] = useState<Langue>("fr");
  useEffect(() => {
    const parametre = new URLSearchParams(window.location.search).get("lang");
    let garde: string | null = null;
    try { garde = localStorage.getItem("langue"); } catch { /* navigation privée */ }
    const choix = parametre ?? garde ?? (navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en");
    if (choix === "en" || choix === "fr") setLangue(choix);
  }, []);
  useEffect(() => { document.documentElement.lang = langue; }, [langue]);
  const changer = (l: Langue) => {
    setLangue(l);
    try { localStorage.setItem("langue", l); } catch { /* rien */ }
  };
  return <Contexte.Provider value={{ langue, changer, t: contenu[langue], c: commun }}>{children}</Contexte.Provider>;
}

export function useLangue() {
  const v = useContext(Contexte);
  if (!v) throw new Error("useLangue hors de LangueProvider");
  return v;
}
