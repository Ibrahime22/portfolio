// Étude de cas du logiciel Thierno Samba, en français et en anglais.
import type { Langue } from "./data";

type Bloc = { titre: string; texte: string };
type Capture = { src: string; legende: string; telephone?: boolean };

type Etude = {
  retour: string;
  kicker: string;
  titre: string;
  resume: string;
  faits: { label: string; valeur: string }[];
  liens: { code: string; projet: string };
  contexte: { titre: string; paragraphes: string[] };
  fonctions: { titre: string; intro: string; captures: Capture[] };
  architecture: { titre: string; intro: string; schema: Record<string, string>; points: string[] };
  defis: { titre: string; liste: (Bloc & { solution: string })[] };
  qualite: { titre: string; chiffres: { valeur: string; label: string }[]; texte: string };
  resultats: { titre: string; points: string[] };
  technos: { titre: string; groupes: { nom: string; liste: string[] }[] };
  appris: Bloc;
  fin: string;
};

export const etude: Record<Langue, Etude> = {
  fr: {
    retour: "← Retour au portfolio",
    kicker: "Étude de cas",
    titre: "Logiciel de gestion de réunion mensuelle — Thierno Samba",
    resume:
      "Un logiciel complet pour une association guinéenne qui se réunit chaque mois depuis 2017 : membres, présences, cotisations, caisse, votes et information des membres, sur ordinateur, tablette et téléphone.",
    faits: [
      { label: "Rôle", valeur: "Projet mené de bout en bout" },
      { label: "Période", valeur: "Décembre 2026" },
      { label: "Utilisateurs", valeur: "Bureau (4 rôles) et tous les membres" },
      { label: "État", valeur: "En ligne sur Oracle Cloud" },
    ],
    liens: { code: "Voir le code sur GitHub", projet: "Tous les projets" },
    contexte: {
      titre: "Le contexte",
      paragraphes: [
        "L'association se réunit le premier dimanche de chaque mois, de 8 h 30 à 10 h (heure de Guinée). Ses membres vivent à Conakry, mais aussi en France, au Canada et ailleurs. Le bureau suivait à la main les inscriptions, les présences, les cotisations de chacun, la caisse et les décisions.",
        "L'objectif : un seul outil, simple à utiliser pendant la réunion, que chaque membre peut aussi consulter depuis son téléphone, et qui ne perd jamais une donnée sur l'argent du groupe.",
      ],
    },
    fonctions: {
      titre: "Ce que fait le logiciel",
      intro: "Les captures montrent le logiciel réel, avec des données d'exemple.",
      captures: [
        { src: "/thierno-samba/seance-emargement.jpg", legende: "La réunion en cours, pas à pas : émargement, encaissements, points et votes, clôture." },
        { src: "/thierno-samba/emargement-qr.jpg", legende: "Émargement par code QR : le code change toutes les 30 secondes." },
        { src: "/thierno-samba/paiement-avance.jpg", legende: "Cotisations mois par mois et paiement d'avance, avec la date de chaque réunion couverte." },
        { src: "/thierno-samba/reunion-vote.jpg", legende: "Ordre du jour minuté, décisions et votes en ligne depuis le téléphone des membres." },
        { src: "/thierno-samba/caisse-somme.jpg", legende: "La caisse : entrées, dépenses avec facture, budget, prévision et collectes." },
        { src: "/thierno-samba/membres-liste.jpg", legende: "Les membres, dans l'ordre d'inscription, y compris ceux qui vivent hors de Guinée." },
        { src: "/thierno-samba/anglais.jpg", legende: "Interface, documents et messages en français et en anglais." },
        { src: "/thierno-samba/tel-accueil.jpg", legende: "L'espace du membre sur son téléphone.", telephone: true },
        { src: "/thierno-samba/tel-payer.jpg", legende: "Le membre déclare son paiement Orange Money ou en espèces.", telephone: true },
        { src: "/thierno-samba/tel-vote.jpg", legende: "Vote secret depuis le téléphone.", telephone: true },
        { src: "/thierno-samba/tel-admin.jpg", legende: "Le bureau sur téléphone : barre en bas, gros boutons.", telephone: true },
      ],
    },
    architecture: {
      titre: "Architecture",
      intro: "Un seul serveur, plusieurs façons d'y accéder. Chaque action est vérifiée par le serveur selon le rôle de la personne connectée.",
      schema: {
        appareils: "Appareils",
        web: "Site installable (PWA)",
        webDetail: "iPad, Mac, PC, téléphone",
        membre: "Espace du membre",
        membreDetail: "téléphone",
        windows: "Application Windows",
        windowsDetail: "WPF",
        serveur: "Serveur ASP.NET Core (.NET 10)",
        serveurDetail: "API, règles, rôles, PDF et Excel",
        base: "SQLite",
        caddy: "Caddy · HTTPS",
        nuage: "Oracle Cloud · Docker",
        essai: "Site d'essai",
        essaiDetail: "données fictives",
        copie: "Copie chiffrée",
        copieDetail: "chaque nuit, ailleurs",
        ci: "GitHub Actions : tests à chaque modification",
      },
      points: [
        "Interface en JavaScript moderne sans cadre (modules) : légère et rapide sur une connexion lente.",
        "Mise à jour en direct : quand un membre du bureau enregistre quelque chose, les autres écrans se rafraîchissent.",
        "Documents produits par le serveur : procès-verbal, reçus, rapports de réunion et du trésorier, liste des membres (PDF et Excel).",
        "Notifications sur le téléphone des membres : rappels de réunion, vote ouvert, paiement reçu, amende.",
      ],
    },
    defis: {
      titre: "Défis et solutions",
      liste: [
        { titre: "Une connexion Internet instable", texte: "La réunion ne doit pas s'arrêter si le réseau coupe.", solution: "Mode hors ligne : les saisies sont gardées sur l'appareil et envoyées au retour de la connexion, avec une clé unique pour ne jamais les enregistrer deux fois." },
        { titre: "L'argent du groupe", texte: "Chaque franc doit être traçable et personne ne doit pouvoir modifier ce qui ne le concerne pas.", solution: "Rôles vérifiés par le serveur, journal de toutes les actions, référence Orange Money refusée en double, annulation au lieu d'effacement." },
        { titre: "Des utilisateurs peu habitués aux logiciels", texte: "Le bureau doit pouvoir tenir la réunion sans formation longue.", solution: "Réunion guidée en quatre étapes, liste « À faire » selon le rôle, bouton « Annuler » après chaque paiement, visite guidée, guides PDF et vidéos de formation." },
        { titre: "Ne jamais perdre de données", texte: "Un serveur peut tomber en panne.", solution: "Sauvegarde quotidienne, copie chiffrée chaque nuit hors du serveur, mise à jour en une commande avec retour automatique à l'ancienne version si le site ne répond pas." },
        { titre: "Des membres partout dans le monde", texte: "Une partie des membres vit hors de Guinée.", solution: "51 pays avec leur indicatif, heure de la réunion affichée à l'heure locale du membre, interface et messages en français ou en anglais." },
      ],
    },
    qualite: {
      titre: "Qualité et tests",
      chiffres: [
        { valeur: "68", label: "tests unitaires des règles (xUnit)" },
        { valeur: "118", label: "étapes de tests de bout en bout (Playwright)" },
        { valeur: "3", label: "tailles d'écran testées" },
        { valeur: "2", label: "systèmes testés à chaque modification" },
      ],
      texte: "Les tests vérifient les calculs des cotisations, de la caisse et des amendes, les droits de chaque rôle et les parcours complets dans le navigateur, sur ordinateur, tablette et téléphone, en français et en anglais. GitHub Actions les lance à chaque modification, sous Linux et sous Windows.",
    },
    resultats: {
      titre: "Résultats",
      points: [
        "Logiciel en ligne en HTTPS sur Oracle Cloud, avec un site d'essai séparé pour former le bureau sans toucher aux vraies données.",
        "Documentation pour les utilisateurs : guide des administrateurs de 68 pages, guide du membre, quatre vidéos de formation.",
        "Le logiciel a été construit par versions successives, chacune montrée au bureau puis améliorée selon ses remarques.",
      ],
    },
    technos: {
      titre: "Technologies",
      groupes: [
        { nom: "Serveur", liste: ["C#", "ASP.NET Core", ".NET 10", "SQLite"] },
        { nom: "Interfaces", liste: ["JavaScript (modules)", "HTML / CSS", "PWA", "WPF"] },
        { nom: "Mise en ligne", liste: ["Docker", "Caddy", "Oracle Cloud", "Linux (Ubuntu)"] },
        { nom: "Qualité", liste: ["xUnit", "Playwright", "GitHub Actions", "Git"] },
      ],
    },
    appris: {
      titre: "Ce que ce projet m'a appris",
      texte: "Écouter les utilisateurs change tout : plusieurs fonctions importantes, comme la réunion pas à pas ou le paiement en espèces, sont venues des remarques du bureau. J'ai aussi appris à traiter la mise en ligne, les sauvegardes et la documentation comme une partie du logiciel, pas comme une étape à la fin.",
    },
    fin: "Vous voulez en savoir plus sur ce projet ?",
  },

  en: {
    retour: "← Back to portfolio",
    kicker: "Case study",
    titre: "Monthly meeting management system — Thierno Samba",
    resume:
      "A complete system for a Guinean association that has met every month since 2017: members, attendance, dues, treasury, voting and member communication, on computer, tablet and phone.",
    faits: [
      { label: "Role", valeur: "End-to-end project" },
      { label: "Period", valeur: "December 2026" },
      { label: "Users", valeur: "Committee (4 roles) and every member" },
      { label: "Status", valeur: "Live on Oracle Cloud" },
    ],
    liens: { code: "View the code on GitHub", projet: "All projects" },
    contexte: {
      titre: "Context",
      paragraphes: [
        "The association meets on the first Sunday of every month, from 8:30 to 10 a.m. (Guinea time). Its members live in Conakry but also in France, Canada and elsewhere. The committee tracked registrations, attendance, each member's dues, the treasury and decisions by hand.",
        "The goal: one tool that is easy to use during the meeting, that every member can also check from their phone, and that never loses data about the group's money.",
      ],
    },
    fonctions: {
      titre: "What the system does",
      intro: "Screenshots of the real system, with sample data.",
      captures: [
        { src: "/thierno-samba/seance-emargement.jpg", legende: "The meeting in progress, step by step: check-in, payments, topics and votes, closing." },
        { src: "/thierno-samba/emargement-qr.jpg", legende: "QR code check-in: the code changes every 30 seconds." },
        { src: "/thierno-samba/paiement-avance.jpg", legende: "Monthly dues and advance payments, with the date of each meeting covered." },
        { src: "/thierno-samba/reunion-vote.jpg", legende: "Timed agenda, decisions and online voting from members' phones." },
        { src: "/thierno-samba/caisse-somme.jpg", legende: "Treasury: income, expenses with receipts, budget, forecast and collections." },
        { src: "/thierno-samba/membres-liste.jpg", legende: "Members in order of registration, including those living outside Guinea." },
        { src: "/thierno-samba/anglais.jpg", legende: "Interface, documents and messages in French and English." },
        { src: "/thierno-samba/tel-accueil.jpg", legende: "The member's personal space on their phone.", telephone: true },
        { src: "/thierno-samba/tel-payer.jpg", legende: "The member declares an Orange Money or cash payment.", telephone: true },
        { src: "/thierno-samba/tel-vote.jpg", legende: "Secret ballot from the phone.", telephone: true },
        { src: "/thierno-samba/tel-admin.jpg", legende: "The committee on a phone: bottom bar, large buttons.", telephone: true },
      ],
    },
    architecture: {
      titre: "Architecture",
      intro: "One server, several ways to reach it. Every action is checked by the server against the signed-in person's role.",
      schema: {
        appareils: "Devices",
        web: "Installable web app (PWA)",
        webDetail: "iPad, Mac, PC, phone",
        membre: "Member space",
        membreDetail: "phone",
        windows: "Windows app",
        windowsDetail: "WPF",
        serveur: "ASP.NET Core server (.NET 10)",
        serveurDetail: "API, rules, roles, PDF and Excel",
        base: "SQLite",
        caddy: "Caddy · HTTPS",
        nuage: "Oracle Cloud · Docker",
        essai: "Test site",
        essaiDetail: "sample data",
        copie: "Encrypted backup",
        copieDetail: "nightly, off-site",
        ci: "GitHub Actions: tests on every change",
      },
      points: [
        "Front end in modern framework-free JavaScript (modules): light and fast on a slow connection.",
        "Live updates: when a committee member saves something, other open screens refresh.",
        "Documents generated by the server: minutes, receipts, meeting and treasurer reports, member list (PDF and Excel).",
        "Notifications on members' phones: meeting reminders, open votes, payment received, fines.",
      ],
    },
    defis: {
      titre: "Challenges and solutions",
      liste: [
        { titre: "An unreliable Internet connection", texte: "The meeting must not stop if the network drops.", solution: "Offline mode: entries are kept on the device and sent when the connection returns, with a unique key so they are never saved twice." },
        { titre: "The group's money", texte: "Every franc must be traceable, and no one should change what is not theirs to change.", solution: "Roles enforced by the server, a log of every action, duplicate Orange Money references refused, cancelling instead of deleting." },
        { titre: "Users new to software", texte: "The committee must be able to run the meeting without long training.", solution: "A four-step guided meeting, a role-based to-do list, an Undo button after each payment, a guided tour, PDF guides and training videos." },
        { titre: "Never losing data", texte: "A server can fail.", solution: "Daily backups, a nightly encrypted copy off the server, and one-command updates that roll back automatically if the site does not respond." },
        { titre: "Members around the world", texte: "Some members live outside Guinea.", solution: "51 countries with their dialling codes, meeting time shown in each member's local time, interface and messages in French or English." },
      ],
    },
    qualite: {
      titre: "Quality and testing",
      chiffres: [
        { valeur: "68", label: "unit tests of business rules (xUnit)" },
        { valeur: "118", label: "end-to-end test steps (Playwright)" },
        { valeur: "3", label: "screen sizes tested" },
        { valeur: "2", label: "operating systems tested on every change" },
      ],
      texte: "Tests cover dues, treasury and fine calculations, each role's permissions and complete browser journeys on desktop, tablet and phone, in French and English. GitHub Actions runs them on every change, on Linux and Windows.",
    },
    resultats: {
      titre: "Results",
      points: [
        "System live over HTTPS on Oracle Cloud, with a separate test site to train the committee without touching real data.",
        "User documentation: a 68-page administrator guide, a member guide and four training videos.",
        "Built in successive versions, each shown to the committee and improved based on its feedback.",
      ],
    },
    technos: {
      titre: "Technologies",
      groupes: [
        { nom: "Server", liste: ["C#", "ASP.NET Core", ".NET 10", "SQLite"] },
        { nom: "Interfaces", liste: ["JavaScript (modules)", "HTML / CSS", "PWA", "WPF"] },
        { nom: "Deployment", liste: ["Docker", "Caddy", "Oracle Cloud", "Linux (Ubuntu)"] },
        { nom: "Quality", liste: ["xUnit", "Playwright", "GitHub Actions", "Git"] },
      ],
    },
    appris: {
      titre: "What this project taught me",
      texte: "Listening to users changes everything: several key features, such as the step-by-step meeting and cash payments, came from the committee's feedback. I also learned to treat deployment, backups and documentation as part of the software, not as a final step.",
    },
    fin: "Want to know more about this project?",
  },
};
