// Contenu du portfolio, en français et en anglais. Les composants lisent la langue choisie avec useLangue().

export type Langue = "fr" | "en";

export const commun = {
  name: "Ibrahima Diallo",
  initials: "ID",
  email: "dialloibrahima2087@gmail.com",
  github: "https://github.com/Ibrahime22",
  linkedin: "https://www.linkedin.com/in/ibrahima-diallo-31b52b160/",
};

type Projet = {
  name: string;
  description: string;
  points?: string[];
  techs: string[];
  featuredTechs: string[];
  image?: string;
  github?: string;
  note?: string;
  etude?: string;
};

type Contenu = {
  nav: { href: string; label: string }[];
  contact: string;
  hero: { kicker: string; tagline: string; stack: string; badges: string[]; projets: string; contacter: string };
  about: { titre: string[]; paragraphes: string[]; stats: { value: string; label: string }[] };
  experience: { titre: string; postes: { period: string; title: string; org: string; points: string[] }[] };
  skills: { titre: string; groupes: { category: string; skills: { name: string; featured?: boolean }[] }[] };
  projects: { titre: string; code: string; etude: string; liste: Projet[] };
  certifications: { titre: string; liste: { titre: string; org: string; date: string; details?: string[] }[] };
  education: { titre: string; liste: { period: string; degree: string; school: string; note?: string; tags: string[] }[] };
  contactSection: { titre: string[]; texte: string; email: string };
  footer: string;
  sections: string[];
};

const thiernoSambaTechs = ["C#", "ASP.NET Core", ".NET 10", "JavaScript", "SQLite", "WPF", "Docker", "Oracle Cloud", "xUnit", "Playwright", "GitHub Actions"];

export const contenu: Record<Langue, Contenu> = {
  fr: {
    nav: [
      { href: "/#about", label: "À propos" },
      { href: "/#experience", label: "Expérience" },
      { href: "/#projects", label: "Projets" },
      { href: "/#skills", label: "Compétences" },
      { href: "/#certifications", label: "Certifications" },
      { href: "/#contact", label: "Contact" },
    ],
    contact: "Me contacter",
    sections: ["À propos", "Expérience", "Projets", "Compétences", "Certifications", "Formation", "Contact"],
    hero: {
      kicker: "Développeur logiciel · Technicien informatique",
      tagline: "Je conçois des logiciels complets, du besoin à la mise en ligne, et j'assure le soutien informatique qui va avec.",
      stack: "C# / .NET · JavaScript · Java · SQL · Docker · Microsoft 365",
      badges: ["Disponible immédiatement", "Gatineau (QC) · Ottawa (ON)", "Bilingue français / anglais", "Ouvert à la relocalisation"],
      projets: "Voir mes projets",
      contacter: "Me contacter",
    },
    about: {
      titre: ["Du code jusqu'à", "l'utilisateur final"],
      paragraphes: [
        "Diplômé en programmation informatique de La Cité collégiale (Ottawa) et titulaire d'un baccalauréat en génie informatique de l'Université Gamal Abdel Nasser de Conakry, j'ai plus de quatre ans d'expérience en informatique, entre le soutien technique et le développement logiciel.",
        "Mon dernier projet, un logiciel de gestion pour une association guinéenne, montre ma façon de travailler : comprendre le besoin des utilisateurs, construire une solution simple à utiliser, la tester sérieusement, puis la mettre en ligne et la documenter.",
        "Bilingue, rigoureux et à l'aise avec les utilisateurs, je cherche un poste en développement logiciel ou en soutien informatique, dans la région d'Ottawa–Gatineau ou ailleurs au Canada.",
      ],
      stats: [
        { value: "4+", label: "ans d'expérience en informatique" },
        { value: "1", label: "logiciel complet mis en ligne" },
        { value: "2", label: "diplômes en informatique" },
        { value: "FR / EN", label: "bilingue" },
      ],
    },
    experience: {
      titre: "Parcours professionnel",
      postes: [
        {
          period: "Déc. 2025 — aujourd'hui",
          title: "Développeur logiciel à mon compte",
          org: "Gatineau, QC",
          points: [
            "Conception, développement et mise en ligne d'un logiciel de gestion pour une association (C#, .NET, JavaScript, SQLite).",
            "Hébergement sur Oracle Cloud avec Docker et HTTPS, sauvegardes chiffrées, documentation et vidéos de formation pour les utilisateurs.",
          ],
        },
        {
          period: "Nov. 2023 — déc. 2025",
          title: "Technicien informatique, niveau 1",
          org: "La Cité collégiale · Ottawa, ON",
          points: [
            "Soutien technique aux étudiants et au personnel : postes Windows, comptes et accès, Microsoft 365, imprimantes et réseau.",
            "Prise en charge et suivi des demandes, en français et en anglais.",
          ],
        },
        {
          period: "Janv. 2020 — juin 2022",
          title: "Technicien informatique",
          org: "Orange Guinée · Conakry",
          points: [
            "Installation, configuration et entretien des postes de travail et des équipements réseau.",
            "Soutien aux utilisateurs et résolution d'incidents matériels et logiciels.",
          ],
        },
        {
          period: "Oct. 2019 — janv. 2020",
          title: "Stagiaire en développement logiciel",
          org: "Altgras",
          points: ["Participation au développement d'applications au sein d'une équipe, avec Git et une méthode agile."],
        },
      ],
    },
    skills: {
      titre: "Technologies & outils",
      groupes: [
        {
          category: "Développement",
          skills: [
            { name: "C# / .NET", featured: true }, { name: "ASP.NET Core", featured: true }, { name: "JavaScript", featured: true },
            { name: "TypeScript" }, { name: "Java" }, { name: "Spring Boot" }, { name: "PHP / Laravel" }, { name: "Python" },
            { name: "SQL", featured: true }, { name: "WPF" },
          ],
        },
        {
          category: "Web & mobile",
          skills: [
            { name: "React" }, { name: "Next.js" }, { name: "Node.js / Express" }, { name: "HTML / CSS" },
            { name: "Applications web installables (PWA)" }, { name: "Flutter" }, { name: "API REST", featured: true },
          ],
        },
        {
          category: "Soutien & infrastructure",
          skills: [
            { name: "Windows / Windows Server", featured: true }, { name: "Active Directory" }, { name: "Microsoft 365", featured: true },
            { name: "Intune / Entra ID" }, { name: "PowerShell" }, { name: "TCP/IP, DNS, DHCP, VPN" }, { name: "Linux" },
            { name: "Hyper-V / VMware" }, { name: "ServiceNow / Jira" },
          ],
        },
        {
          category: "Cloud, DevOps & qualité",
          skills: [
            { name: "Docker", featured: true }, { name: "Oracle Cloud" }, { name: "Azure (en cours)" }, { name: "Git / GitHub", featured: true },
            { name: "GitHub Actions" }, { name: "Tests automatisés (xUnit, Playwright)" }, { name: "Agile / Scrum" }, { name: "UML" },
            { name: "Power Apps / Power Automate" },
          ],
        },
      ],
    },
    projects: {
      titre: "Ce que j'ai construit",
      code: "Voir le code sur GitHub",
      etude: "Lire l'étude de cas",
      liste: [
        {
          name: "Logiciel de gestion de réunion mensuelle — Thierno Samba",
          description:
            "Logiciel complet pour une association guinéenne (Conakry et diaspora) : site installable pour le bureau et espace personnel pour chaque membre. Cotisations et paiements Orange Money, émargement par code QR, votes en ligne, caisse, rapports PDF et Excel, notifications, français et anglais, version Windows.",
          points: [
            "Projet mené de bout en bout : besoins du bureau, conception, développement, tests, mise en ligne et formation des utilisateurs.",
            "Serveur ASP.NET Core (.NET 10), interface en JavaScript, application Windows en WPF, base SQLite.",
            "Hébergé sur Oracle Cloud avec Docker et HTTPS ; sauvegardes chiffrées et site d'essai séparé.",
            "68 tests unitaires et 118 étapes de tests de bout en bout (Playwright), lancés à chaque modification par GitHub Actions.",
          ],
          techs: thiernoSambaTechs,
          featuredTechs: ["C#", "ASP.NET Core", "Docker"],
          image: "/projects/reunion-mensuelle.png",
          github: "https://github.com/Ibrahime22/reunion-mensuelle",
          etude: "/projets/thierno-samba",
        },
        {
          name: "Système de gestion immobilière",
          description:
            "Plateforme multi-technologies : tableau de bord web Laravel pour les gestionnaires (propriétés, locataires, contrats, paiements, statistiques), API REST Spring Boot sécurisée par JWT et application mobile Flutter connectée aux deux serveurs, avec une base MySQL partagée.",
          techs: ["Laravel", "Spring Boot", "Flutter", "MySQL", "JWT", "PHP", "Java", "Dart"],
          featuredTechs: ["Laravel", "Spring Boot", "Flutter"],
          image: "/projects/gestion-immobiliere.png",
          github: "https://github.com/Ibrahime22/gestion-immobiliere",
        },
        {
          name: "Échange de briques LEGO",
          description:
            "Application web où les membres échangent des pièces LEGO : catalogue de briques avec images, création et suivi des échanges, comptes des membres et pages sécurisées.",
          techs: ["Node.js", "Express", "Handlebars", "SQLite", "JavaScript"],
          featuredTechs: ["Node.js", "Express"],
          image: "/projects/echange-briques.png",
          github: "https://github.com/Ibrahime22/Echange_briques",
        },
        {
          name: "Applications Power Apps",
          description:
            "Deux applications Microsoft Power Apps pour une association : gestion des membres et des réunions (première version du logiciel Thierno Samba) et suivi des demandes informatiques, avec rappels automatiques par Power Automate.",
          techs: ["Power Apps", "Power Automate", "Microsoft 365"],
          featuredTechs: ["Power Apps"],
          image: "/projects/power-apps.png",
          github: "https://github.com/Ibrahime22/Power-Apps-Projects",
        },
        {
          name: "Application mobile de gestion de tontine",
          description:
            "Conception des fonctionnalités d'inscription des membres, de suivi des cotisations et d'historique des paiements d'un système financier communautaire (tontine).",
          techs: ["Mobile", "SQL", "Gestion de données"],
          featuredTechs: ["Mobile"],
        },
        {
          name: "Give It Away — plateforme de réemploi",
          description:
            "Contribution à une plateforme web Node.js d'échange et de réutilisation d'objets : gestion des utilisateurs, des échanges et des notifications.",
          techs: ["Node.js", "JavaScript", "API REST", "SQL", "AWS"],
          featuredTechs: ["Node.js"],
          note: "Projet d'équipe",
        },
      ],
    },
    certifications: {
      titre: "Certifications",
      liste: [
        { titre: "Certificat professionnel Google en soutien informatique (IT Support)", org: "Google · Coursera", date: "2026" },
        { titre: "Certificat professionnel Google en cybersécurité", org: "Google · Coursera", date: "En cours" },
        {
          titre: "Six certificats LinkedIn Learning",
          org: "LinkedIn Learning",
          date: "Janv. 2026",
          details: [
            "Fondements de la sécurité informatique et de la cybersécurité",
            "Fondements des réseaux : protocoles, outils et ligne de commande",
            "L'essentiel de Windows Server 2025",
            "L'essentiel de Windows PowerShell 7",
            "Enjeux du support informatique à l'ère de la transformation digitale",
            "L'IA dans le contexte de la cybersécurité",
          ],
        },
      ],
    },
    education: {
      titre: "Formation",
      liste: [
        {
          period: "2023 — 2025",
          degree: "DEC — Programmation informatique",
          school: "La Cité collégiale · Ottawa, ON",
          note: "Moyenne cumulative : 3,41 / 4",
          tags: ["C#", "Java", "JavaScript", "React", "SQL", "Git"],
        },
        {
          period: "2019 — 2023",
          degree: "Baccalauréat (Licence) — Génie informatique",
          school: "Université Gamal Abdel Nasser · Conakry, Guinée",
          tags: ["Algorithmique", "Architecture logicielle", "Réseaux", "Systèmes d'exploitation"],
        },
      ],
    },
    contactSection: {
      titre: ["Travaillons", "ensemble."],
      texte: "Je suis disponible immédiatement pour un poste en développement logiciel ou en soutien informatique. Écrivez-moi : je réponds rapidement.",
      email: "Courriel",
    },
    footer: "Développeur logiciel et technicien informatique · Gatineau (QC)",
  },

  en: {
    nav: [
      { href: "/#about", label: "About" },
      { href: "/#experience", label: "Experience" },
      { href: "/#projects", label: "Projects" },
      { href: "/#skills", label: "Skills" },
      { href: "/#certifications", label: "Certifications" },
      { href: "/#contact", label: "Contact" },
    ],
    contact: "Contact me",
    sections: ["About", "Experience", "Projects", "Skills", "Certifications", "Education", "Contact"],
    hero: {
      kicker: "Software developer · IT technician",
      tagline: "I build complete software, from requirements to deployment, and provide the IT support that goes with it.",
      stack: "C# / .NET · JavaScript · Java · SQL · Docker · Microsoft 365",
      badges: ["Available now", "Gatineau (QC) · Ottawa (ON)", "Bilingual French / English", "Open to relocation"],
      projets: "See my projects",
      contacter: "Contact me",
    },
    about: {
      titre: ["From code to", "the end user"],
      paragraphes: [
        "I hold a diploma in Computer Programming from La Cité collégiale (Ottawa) and a bachelor's degree in Computer Engineering from Gamal Abdel Nasser University of Conakry, with more than four years of IT experience in technical support and software development.",
        "My latest project, a management system for a Guinean association, shows how I work: understand what users need, build a solution that is easy to use, test it thoroughly, then deploy and document it.",
        "Bilingual, thorough and comfortable with users, I am looking for a software development or IT support role in the Ottawa–Gatineau area or elsewhere in Canada.",
      ],
      stats: [
        { value: "4+", label: "years of IT experience" },
        { value: "1", label: "complete system deployed" },
        { value: "2", label: "IT degrees" },
        { value: "FR / EN", label: "bilingual" },
      ],
    },
    experience: {
      titre: "Work experience",
      postes: [
        {
          period: "Dec 2025 — present",
          title: "Freelance software developer",
          org: "Gatineau, QC",
          points: [
            "Designed, built and deployed a management system for an association (C#, .NET, JavaScript, SQLite).",
            "Hosting on Oracle Cloud with Docker and HTTPS, encrypted backups, user documentation and training videos.",
          ],
        },
        {
          period: "Nov 2023 — Dec 2025",
          title: "IT technician, level 1",
          org: "La Cité collégiale · Ottawa, ON",
          points: [
            "Technical support for students and staff: Windows workstations, accounts and access, Microsoft 365, printers and network.",
            "Handled and followed up on requests, in French and English.",
          ],
        },
        {
          period: "Jan 2020 — Jun 2022",
          title: "IT technician",
          org: "Orange Guinée · Conakry",
          points: [
            "Installed, configured and maintained workstations and network equipment.",
            "Supported users and resolved hardware and software incidents.",
          ],
        },
        {
          period: "Oct 2019 — Jan 2020",
          title: "Software development intern",
          org: "Altgras",
          points: ["Took part in application development within a team, using Git and an agile method."],
        },
      ],
    },
    skills: {
      titre: "Technologies & tools",
      groupes: [
        {
          category: "Development",
          skills: [
            { name: "C# / .NET", featured: true }, { name: "ASP.NET Core", featured: true }, { name: "JavaScript", featured: true },
            { name: "TypeScript" }, { name: "Java" }, { name: "Spring Boot" }, { name: "PHP / Laravel" }, { name: "Python" },
            { name: "SQL", featured: true }, { name: "WPF" },
          ],
        },
        {
          category: "Web & mobile",
          skills: [
            { name: "React" }, { name: "Next.js" }, { name: "Node.js / Express" }, { name: "HTML / CSS" },
            { name: "Installable web apps (PWA)" }, { name: "Flutter" }, { name: "REST APIs", featured: true },
          ],
        },
        {
          category: "Support & infrastructure",
          skills: [
            { name: "Windows / Windows Server", featured: true }, { name: "Active Directory" }, { name: "Microsoft 365", featured: true },
            { name: "Intune / Entra ID" }, { name: "PowerShell" }, { name: "TCP/IP, DNS, DHCP, VPN" }, { name: "Linux" },
            { name: "Hyper-V / VMware" }, { name: "ServiceNow / Jira" },
          ],
        },
        {
          category: "Cloud, DevOps & quality",
          skills: [
            { name: "Docker", featured: true }, { name: "Oracle Cloud" }, { name: "Azure (in progress)" }, { name: "Git / GitHub", featured: true },
            { name: "GitHub Actions" }, { name: "Automated testing (xUnit, Playwright)" }, { name: "Agile / Scrum" }, { name: "UML" },
            { name: "Power Apps / Power Automate" },
          ],
        },
      ],
    },
    projects: {
      titre: "What I have built",
      code: "View the code on GitHub",
      etude: "Read the case study",
      liste: [
        {
          name: "Monthly meeting management system — Thierno Samba",
          description:
            "A complete system for a Guinean association (Conakry and diaspora): an installable web app for the committee and a personal space for each member. Dues and Orange Money payments, QR code check-in, online voting, treasury, PDF and Excel reports, notifications, French and English, Windows version.",
          points: [
            "End-to-end project: committee requirements, design, development, testing, deployment and user training.",
            "ASP.NET Core server (.NET 10), JavaScript front end, WPF Windows app, SQLite database.",
            "Hosted on Oracle Cloud with Docker and HTTPS; encrypted backups and a separate test site.",
            "68 unit tests and 118 end-to-end test steps (Playwright), run on every change by GitHub Actions.",
          ],
          techs: thiernoSambaTechs,
          featuredTechs: ["C#", "ASP.NET Core", "Docker"],
          image: "/projects/reunion-mensuelle.png",
          github: "https://github.com/Ibrahime22/reunion-mensuelle",
          etude: "/projets/thierno-samba",
        },
        {
          name: "Property management system",
          description:
            "Multi-technology platform: a Laravel web dashboard for managers (properties, tenants, leases, payments, statistics), a Spring Boot REST API secured with JWT, and a Flutter mobile app connected to both back ends through a shared MySQL database.",
          techs: ["Laravel", "Spring Boot", "Flutter", "MySQL", "JWT", "PHP", "Java", "Dart"],
          featuredTechs: ["Laravel", "Spring Boot", "Flutter"],
          image: "/projects/gestion-immobiliere.png",
          github: "https://github.com/Ibrahime22/gestion-immobiliere",
        },
        {
          name: "LEGO brick exchange",
          description:
            "A web app where members trade LEGO pieces: brick catalogue with images, creating and tracking trades, member accounts and protected pages.",
          techs: ["Node.js", "Express", "Handlebars", "SQLite", "JavaScript"],
          featuredTechs: ["Node.js", "Express"],
          image: "/projects/echange-briques.png",
          github: "https://github.com/Ibrahime22/Echange_briques",
        },
        {
          name: "Power Apps applications",
          description:
            "Two Microsoft Power Apps for an association: member and meeting management (the first version of the Thierno Samba system) and IT request tracking, with automatic reminders through Power Automate.",
          techs: ["Power Apps", "Power Automate", "Microsoft 365"],
          featuredTechs: ["Power Apps"],
          image: "/projects/power-apps.png",
          github: "https://github.com/Ibrahime22/Power-Apps-Projects",
        },
        {
          name: "Mobile app for managing a tontine",
          description:
            "Designed the member registration, contribution tracking and payment history features of a community savings system (tontine).",
          techs: ["Mobile", "SQL", "Data management"],
          featuredTechs: ["Mobile"],
        },
        {
          name: "Give It Away — reuse platform",
          description:
            "Contribution to a Node.js web platform for exchanging and reusing items: user management, exchanges and notifications.",
          techs: ["Node.js", "JavaScript", "REST API", "SQL", "AWS"],
          featuredTechs: ["Node.js"],
          note: "Team project",
        },
      ],
    },
    certifications: {
      titre: "Certifications",
      liste: [
        { titre: "Google IT Support Professional Certificate", org: "Google · Coursera", date: "2026" },
        { titre: "Google Cybersecurity Professional Certificate", org: "Google · Coursera", date: "In progress" },
        {
          titre: "Six LinkedIn Learning certificates (in French)",
          org: "LinkedIn Learning",
          date: "Jan 2026",
          details: [
            "IT security and cybersecurity foundations",
            "Networking foundations: protocols, tools and command line",
            "Windows Server 2025 essential training",
            "Windows PowerShell 7 essential training",
            "IT support in the age of digital transformation",
            "AI in cybersecurity",
          ],
        },
      ],
    },
    education: {
      titre: "Education",
      liste: [
        {
          period: "2023 — 2025",
          degree: "DEC (college diploma) — Computer Programming",
          school: "La Cité collégiale · Ottawa, ON",
          note: "Cumulative GPA: 3.41 / 4",
          tags: ["C#", "Java", "JavaScript", "React", "SQL", "Git"],
        },
        {
          period: "2019 — 2023",
          degree: "Bachelor's degree — Computer Engineering",
          school: "Gamal Abdel Nasser University · Conakry, Guinea",
          tags: ["Algorithms", "Software architecture", "Networking", "Operating systems"],
        },
      ],
    },
    contactSection: {
      titre: ["Let's work", "together."],
      texte: "I am available now for a software development or IT support role. Send me an email: I reply quickly.",
      email: "Email",
    },
    footer: "Software developer and IT technician · Gatineau (QC)",
  },
};
