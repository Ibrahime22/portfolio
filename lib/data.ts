export const data = {
  name: "Ibrahima Diallo",
  initials: "NN",
  role: "Développeur logiciel junior",
  location: "Ottawa / Gatineau, ON",
  email: "dialloibrahima2087@email.com",
  github: "https://github.com/Ibrahime22",
  linkedin: "https://www.linkedin.com/in/ibrahima-diallo-31b52b160/",
  jobRef: "",

  about: [
    "Diplômé en programmation informatique à La Cité collégiale (Ottawa) et titulaire d'un baccalauréat en génie informatique de l'Université Gamal Abdel Nasser (Guinée), je combine une formation solide avec un intérêt marqué pour l'intelligence artificielle et l'automatisation des processus.",
    "Je m'intéresse particulièrement aux outils Microsoft (Power Platform, Azure AI, Copilot Studio) et cherche à les appliquer à des solutions concrètes qui améliorent l'efficacité et l'expérience utilisateur.",
    "Bilingue français/anglais, collaboratif et orienté solutions, je suis prêt à contribuer à une équipe de développement d'applications web et logiciels.",
  ],

  stats: [
    { value: "6+", label: "Projets réalisés" },
    { value: "2", label: "Diplômes obtenus" },
    { value: "8+", label: "Technologies maîtrisées" },
    { value: "FR/EN", label: "Bilingue" },
  ],

  skillGroups: [
    {
      category: "Langages",
      skills: [
        { name: "Python", featured: true },
        { name: "Java", featured: true },
        { name: "C#", featured: true },
        { name: "JavaScript", featured: true },
        { name: "SQL", featured: true },
        { name: "HTML / CSS", featured: false },
        { name: "PHP", featured: true },
        { name: "Dart", featured: false },
        { name: "C", featured: true },
        { name: "C++", featured: false },
      ],
    },
    {
      category: "Frameworks & Runtimes",
      skills: [
        { name: "Node.js", featured: true },
        { name: "React.js", featured: true },
        { name: "Next.js", featured: true },
        { name: "REST API", featured: false },
        { name: "Laravel", featured: true },
        { name: "Spring Boot", featured: true },
        { name: "Flutter", featured: true },
        { name: "Express.js", featured: true },
      ],
    },
    {
      category: "Microsoft / Azure",
      skills: [
        { name: "Azure AI Services", featured: true },
        { name: "Power Platform", featured: true },
        { name: "Copilot Studio", featured: true },
        { name: "Power BI", featured: true },
        { name: "Azure AI Foundry", featured: false },
        { name: "Microsoft 365", featured: false },
      ],
    },
    {
      category: "Méthodes & Outils",
      skills: [
        { name: "Git", featured: true },
        { name: "Agile / Scrum", featured: true },
        { name: "UML", featured: false },
        { name: "Tests logiciels", featured: false },
        { name: "Conception BDD", featured: false },
        { name: "ML (bases)", featured: false },
      ],
    },
  ],

  projects: [
    {
      num: "01",
      name: "Logiciel de gestion de réunion mensuelle — Thierno Samba",
      description:
        "Logiciel complet développé pour une association guinéenne (Conakry et diaspora) : site web installable pour le bureau et espace personnel pour chaque membre. Cotisations et paiements Orange Money, émargement par code QR, votes en ligne, caisse, rapports PDF et Excel, notifications, mode hors ligne, français et anglais, version Windows (WPF). Mis en ligne sur Oracle Cloud avec Docker et HTTPS, sauvegardes chiffrées, tests automatisés (xUnit, Playwright) et intégration continue GitHub Actions.",
      techs: ["C#", "ASP.NET Core", ".NET 10", "JavaScript", "SQLite", "WPF", "Docker", "Oracle Cloud", "Playwright", "GitHub Actions"],
      featuredTechs: ["C#", "ASP.NET Core", "Docker"],
      image: "/projects/reunion-mensuelle.png",
      github: "https://github.com/Ibrahime22/reunion-mensuelle",
    },
    {
      num: "02",
      name: "Give It Away — Plateforme de réemploi",
      description:
        "Contribution au développement d'une plateforme web Node.js favorisant l'échange et la réutilisation d'objets. Développement des fonctionnalités de gestion des utilisateurs, des échanges et des notifications.",
      techs: ["Node.js", "JavaScript", "REST API", "SQL"],
      featuredTechs: ["Node.js", "JavaScript"],
      image: "/projects/give-it-away.png",
    },
    {
      num: "03",
      name: "Application mobile de gestion de tontine",
      description:
        "Conception des fonctionnalités d'inscription des membres, de suivi des cotisations et d'historique des paiements dans un système financier communautaire.",
      techs: ["Mobile", "SQL", "Gestion de données"],
      featuredTechs: ["Mobile", "SQL"],
      image: "/projects/tontine.png",
    },
    {
      num: "04",
      name: "Applications React.js & Next.js",
      description:
        "Développement d'interfaces utilisateur responsives connectées à des API REST. Mise en place de composants réutilisables et optimisation des performances de rendu.",
      techs: ["React.js", "Next.js", "REST API", "JavaScript"],
      featuredTechs: ["React.js", "Next.js"],
      image: "/projects/react-nextjs.png",
    },
    {
      num: "05",
      name: "Projet d'intégration académique",
      description:
        "Analyse UML complète, conception du schéma de base de données et développement d'un système web selon des méthodologies agiles, incluant sprints et revues de code.",
      techs: ["Agile", "UML", "Conception BDD", "Web"],
      featuredTechs: ["Agile", "UML"],
      image: "/projects/projet-academique.png",
    },
    {
      num: "06",
      name: "Tests logiciels & assurance qualité",
      description:
        "Rédaction de cas de test, identification et documentation des bogues, mise en place d'un cycle d'amélioration continue pour garantir la qualité des livrables.",
      techs: ["QA", "Test cases", "Débogage", "Documentation"],
      featuredTechs: ["QA"],
      image: "/projects/tests-logiciels.png",
    },
    {
      num: "07",
      name: "Système de Gestion Immobilière",
      description:
        "Plateforme complète de gestion immobilière multi-technologies : dashboard web Laravel pour les gestionnaires (CRUD propriétés, locataires, contrats, paiements, tableau de bord avec statistiques), API REST Spring Boot sécurisée par JWT, et application mobile Flutter connectée aux deux backends via une base de données MySQL partagée.",
      techs: ["Laravel", "Spring Boot", "Flutter", "MySQL", "JWT", "PHP", "Java", "Dart"],
      featuredTechs: ["Laravel", "Spring Boot", "Flutter"],
      image: "/projects/immobilier-dashboard.png",
      github: "https://github.com/Ibrahime22/gestion-immobiliere",
    },
  ],

  education: [
    {
      period: "2023 — 2025",
      degree: "DEC — Programmation informatique",
      school: "La Cité collégiale · Ottawa, Ontario, Canada",
      tags: ["Python", "JavaScript", "React.js", "SQL", "Git", "Node.js"],
    },
    {
      period: "2019 — 2023",
      degree: "Licence (Baccalauréat) — Génie informatique",
      school: "Université Gamal Abdel Nasser · Conakry, Guinée",
      tags: ["Algorithmique", "Architecture logicielle", "Réseaux", "Systèmes d'exploitation"],
    },
  ],
};
