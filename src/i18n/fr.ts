import type { Dictionary } from "./en";
import tools from "./tools/fr";

const fr: Dictionary = {
  meta: {
    homeTitle: "Automatisation leads, CRM et support B2B | TascaLab",
    homeDescription:
      "Automatisation des leads et intégration CRM pour équipes B2B : scoring IA, HubSpot et Attio, plus automatisation du support. Prix fixes, Health Check gratuit.",
  },
  nav: {
    services: "Ce que je fais",
    whyMe: "Pourquoi moi ?",
    pricing: "Tarifs",
    reviews: "Avis",
    faq: "FAQ",
    blog: "Blog",
    cta: "Health Check gratuit",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    logoAlt: "Logo TascaLab",
    skipToContent: "Aller au contenu",
  },
  hero: {
    titleBefore: "Réponses, appels et rendez-vous commerciaux ",
    titleHighlight: "enregistrés pour vous dans HubSpot ou Attio",
    titleAfter: "",
    sectors: "Je travaille surtout avec des équipes commerciales B2B, des e-commerçants et des opérations logistiques.",
    intro: "J'automatise les leads, le CRM et le support des petites équipes B2B. Prix fixe à partir de {price}, payé une seule fois.",
    callNote: "Health Check gratuit : un appel de 30 minutes avec moi, puis un rapport écrit.",
    ctaBook: "Réserver un Health Check gratuit",
    ctaUpwork: "Avis sur Upwork",
    highlights: ["Fonctionne avec votre CRM ou helpdesk actuel", "Opérationnel en 1 à 3 semaines", "30 jours de corrections gratuites"],
    integratesWith: "S'intègre avec",
  },
  recentWork: {
    title: "Travaux récents",
    situationLabel: "Situation",
    changeLabel: "Ce qui a changé",
    resultLabel: "Résultat",
    guide: "Lire le guide",
    cases: [
      {
        title: "Traitement des réponses de prospection",
        situation: "Une équipe commerciale B2B enregistrait à la main les réponses de prospection dans son CRM.",
        change:
          "L'IA classe désormais chaque réponse Lemlist et l'enregistre dans la bonne affaire dans HubSpot et Attio, avec des alertes Slack.",
        result: "Les réponses ne sont plus saisies à la main.",
      },
      {
        title: "Scoring des visiteurs du site",
        situation: "Une entreprise ne voyait pas quels visiteurs de son site comptaient vraiment.",
        change:
          "Chaque entreprise identifiée est désormais évaluée par rapport au profil client idéal et enregistrée dans HubSpot.",
        result: "Un récapitulatif hebdomadaire, classé par score.",
      },
      {
        title: "Migration de plateforme d'automatisation",
        situation: "La plateforme d'automatisation d'une équipe a annoncé sa fermeture.",
        change: "Plus de 20 workflows en production ont été migrés vers n8n.",
        result: "Tout était en service avant la date limite.",
      },
      {
        title: "Suivi des commandes en logistique",
        situation: "Un centre logistique suivait et gérait son flux de commandes à la main, avec 5 personnes.",
        change:
          "Un backend n8n transfère désormais les données de ChannelDock vers Supabase, et un tableau de bord les affiche par vendeur et par employé d'entrepôt.",
        result: "Le flux de commandes est géré par 1 personne au lieu de 5.",
      },
    ],
  },
  services: {
    title: "Services d'automatisation des leads, du CRM et du support",
    details: "Ce qui est inclus et ce que ça coûte",
    guides: "Guides",
    items: [
      {
        title: "Automatisation des leads",
        description:
          "Vos leads issus des visiteurs du site, des formulaires et des réponses aux campagnes d'outreach sont classés par IA, notés par rapport à votre profil client idéal et enregistrés dans votre CRM avec des alertes pour l'équipe.",
      },
      {
        title: "Intégration et automatisation CRM",
        description:
          "Votre CRM (HubSpot, Attio) connecté à vos outils d'outreach, de téléphonie et d'enrichissement. Réponses, appels et transcriptions enregistrés automatiquement sur le bon deal, et migrations de workflows entre plateformes.",
      },
      {
        title: "Automatisation du support",
        description:
          "Automatisation du support client pour votre helpdesk (Zendesk, Freshdesk, Jira) : chatbots et bots vocaux, routage et catégorisation des tickets, et rapports automatisés.",
      },
    ],
  },
  process: {
    title: "Du premier appel à une automatisation qui fonctionne",
    intro:
      "Après la réservation du Health Check : un appel de 30 minutes, puis un rapport écrit avec des recommandations et un prix fixe. Sans engagement.",
    steps: [
      {
        title: "Health Check gratuit",
        description: "Un appel de 30 minutes sur votre configuration et les endroits où l'automatisation serait utile.",
      },
      {
        title: "Rapport écrit",
        description: "2 à 3 recommandations, l'offre qui vous convient et son prix fixe.",
      },
      {
        title: "Prix fixe convenu",
        description: "Convenu avant le début des travaux. Payé une seule fois, sans abonnement.",
      },
      {
        title: "Réalisé en 1 à 3 semaines",
        description: "Intégré à votre CRM ou helpdesk et exécuté dans vos propres comptes.",
      },
      {
        title: "30 jours de corrections gratuites",
        description: "Si quelque chose que j'ai construit casse dans les 30 jours suivant le lancement, je le répare gratuitement.",
      },
    ],
  },
  fit: {
    title: "À qui s'adresse cette automatisation",
    intro: "Le plus souvent de petites équipes B2B avec des tâches répétitives dans leurs outils du quotidien.",
    goodTitle: "C'est pour vous",
    notTitle: "Ce n'est pas pour vous",
    good: [
      "Du travail commercial ou de support répétitif, tous les jours",
      "Vous utilisez HubSpot, Attio, Zendesk, Freshdesk ou un outil similaire",
      "Des leads, réponses ou rapports encore traités à la main",
      "Des outils qui ne communiquent pas entre eux",
    ],
    not: [
      "Vous avez besoin d'un responsable support à temps plein",
      "Vous voulez remplacer tous vos outils",
      "Vous attendez de l'IA qu'elle remplace votre équipe",
    ],
  },
  whyMe: {
    title: "Conçu et suivi par une seule personne",
    role: "Spécialiste de l'automatisation IA",
    more: "En savoir plus sur moi",
    items: [
      {
        title: "J'ai fait ce travail à la main",
        description: "J'ai moi-même travaillé dans le support : tickets traités, rapports construits à la main. Je sais ce qui ralentit les équipes.",
      },
      {
        title: "Conçu pour tenir",
        description: "Gestion des erreurs, tests des cas limites et supervision dans chaque automatisation.",
      },
      {
        title: "Tout vous appartient",
        description: "Documentation complète et passation. Vous n'êtes pas captif.",
      },
      {
        title: "Des réponses franches",
        description: "Si quelque chose ne vaut pas la peine d'être automatisé, je vous le dirai.",
      },
    ],
  },
  pricing: {
    title: "Forfaits d'automatisation à prix fixe",
    intro: "Un prix, payé une seule fois. Sans abonnement.",
    oneTimeFee: "paiement unique",
    cta: "En parler lors d'un Health Check",
    from: "à partir de {price}",
    delivery: "Livraison",
    deliveryTime: "1 à 3 semaines",
    included: "Ce qui est inclus",
    groups: {
      leads: "Automatisation des leads et du CRM",
      support: "Automatisation du support",
      custom: "Projets sur mesure",
    },
    running: "Coûts mensuels de fonctionnement",
    showRunning: "Afficher les coûts mensuels de fonctionnement",
    hideRunning: "Masquer les coûts mensuels de fonctionnement",
    runningNote: "Facturés par les fournisseurs des outils. Non inclus dans le prix de l'offre.",
    estimate: "Estimez les vôtres avec mes calculateurs gratuits :",
    // Same order as PACKAGES in src/lib/pricing.ts. Names stay in English in every language.
    plans: [
      {
        name: "Starter Chat Bot",
        description: "Répond aux questions courantes sur 1–2 canaux et transmet le reste à votre équipe.",
        included: [
          "1–2 canaux : site web, WhatsApp, Telegram, Messenger ou Instagram",
          "Répond aux FAQ et collecte les informations client",
          "Transmet le reste à votre équipe",
        ],
        running: [
          "Utilisation de l'IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie*",
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
          "WhatsApp uniquement : à partir du 1er octobre 2026, 1 000 messages de service gratuits par mois et par numéro professionnel, puis tarif de Meta par message",
        ],
      },
      {
        name: "Voice Bot",
        description: "Répond aux appels entrants, les trie et les transfère à votre équipe.",
        included: [
          "Répond aux appels entrants",
          "Tri et transfert propre vers votre équipe",
          "Connecté à votre helpdesk",
        ],
        running: [
          "Frais à la minute de la plateforme vocale, par ex. Retell AI à partir de 0,07 $ la minute, plus le modèle d'IA et la ligne téléphonique",
          "Un numéro de téléphone fourni par votre opérateur téléphonique",
        ],
      },
      {
        name: "Standard Chat Bot",
        description: "Gère des conversations plus complexes sur 3–5 canaux.",
        included: [
          "3–5 canaux",
          "Conversations en plusieurs étapes",
          "Transfert vers votre équipe, connecté à votre helpdesk",
        ],
        running: [
          "Utilisation de l'IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie*",
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
          "WhatsApp uniquement : à partir du 1er octobre 2026, 1 000 messages de service gratuits par mois et par numéro professionnel, puis tarif de Meta par message",
        ],
      },
      {
        name: "Ticket Routing & Categorization",
        description: "Chaque ticket tagué, priorisé et attribué dès son arrivée.",
        included: [
          "L'IA classe chaque nouveau ticket selon le sujet et l'urgence",
          "Définit les tags et la priorité, attribue au bon groupe",
          "Zendesk, Freshdesk ou Jira Service Management",
        ],
        running: [
          "Classification par IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie*",
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
        ],
      },
      {
        name: "Automated Reports",
        description: "Les rapports que votre équipe prépare à la main, envoyés automatiquement.",
        included: [
          "Indicateurs clés de support issus de votre helpdesk",
          "Envoi planifié par e-mail ou dans Slack",
        ],
        running: [
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
          "Pas de frais d'IA, sauf si vous voulez des résumés rédigés par l'IA",
        ],
      },
      {
        name: "Custom Automation",
        description: "Construite autour de vos workflows, de vos outils et de vos besoins.",
        included: [
          "Périmètre défini lors de votre Health Check gratuit",
          "Prix fixe convenu avant le début des travaux",
          "Tout outil doté d'une API ou de webhooks",
        ],
        running: ["Selon les outils utilisés ; estimation fournie dans le rapport de votre Health Check"],
      },
      {
        name: "Lead Capture & Scoring",
        description: "Des leads d'une même source classés et évalués par l'IA, enregistrés dans votre CRM.",
        included: [
          "Leads d'une seule source, classés et notés par IA",
          "Enregistrés dans votre CRM",
          "Alertes par e-mail ou Slack",
        ],
        running: [
          "Utilisation de l'IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie*",
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
        ],
      },
      {
        name: "CRM Integration",
        description: "Deux outils connectés à votre CRM, l'activité enregistrée dans les bonnes fiches.",
        included: [
          "Deux outils connectés à votre CRM",
          "Réponses et activités enregistrées sur les bonnes fiches",
          "Gestion des erreurs et alertes",
        ],
        running: [
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
        ],
      },
      {
        name: "Support Automation",
        description: "La partie répétitive de votre support, automatisée et connectée à votre helpdesk.",
        included: [
          "Chatbots et bots vocaux qui répondent aux questions et appels courants",
          "Tickets routés, tagués et priorisés automatiquement",
          "Rapports envoyés par e-mail ou Slack selon un planning",
          "Connecté à Zendesk, Freshdesk ou Jira",
        ],
        running: [
          "Utilisation de l'IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie*",
          "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement)",
          "Bots vocaux uniquement : frais à la minute de la plateforme vocale, par ex. Retell AI à partir de 0,07 $ la minute, plus le modèle d'IA et la ligne téléphonique",
        ],
      },
    ],
    footnote:
      "* Prix catalogue d'Anthropic (octobre 2026) pour les prompts jusqu'à 100 000 tokens ; les prompts plus longs coûtent 0,50 $ / 2,50 $. Les autres fournisseurs et modèles ont des tarifs différents, et les fournisseurs peuvent modifier leurs prix.",
    allPackages: "Chaque offre inclut 30 jours de corrections gratuites et une documentation complète.",
    healthCheck: {
      title: "Health Check gratuit",
      text: "Un appel de 30 minutes, puis un rapport écrit : ce qu'il faut automatiser en premier, l'offre qui vous convient et son prix.",
      cta: "Réserver votre Health Check",
      price: "Gratuit",
    },
  },
  data: {
    title: "Vos données et le RGPD",
    intro: "Vous choisissez où tourne votre automatisation.",
    options: [
      {
        title: "Dans vos propres comptes (par défaut)",
        points: [
          "Tourne dans vos propres comptes : CRM, helpdesk, automatisation et IA",
          "Les données clients restent dans des systèmes que vous contrôlez",
          "Tout vous appartient et vous contrôlez mes accès",
        ],
      },
      {
        title: "Hébergement par mes soins, avec un DPA",
        points: [
          "Contrat de sous-traitance (DPA) au titre de l'article 28 du RGPD, signé avant tout traitement de données personnelles",
          "Sous-traitants ultérieurs uniquement avec votre autorisation écrite",
          "À la fin, données supprimées ou restituées, à votre choix",
        ],
      },
    ],
    note: "Cette section décrit la manière dont les projets sont organisés. Elle ne constitue pas un conseil juridique.",
  },
  reviews: {
    title: "Avis vérifiés sur Upwork",
    intro: "Issus de contrats payés sur Upwork.",
    quoted: "Avis cités mot pour mot depuis mon profil Upwork.",
    verify: "Vérifier sur Upwork",
    stars: "{rating} sur 5 étoiles",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Dois-je changer de CRM ou d'outils de support ?",
        a: "Non. Je travaille avec ce que vous utilisez déjà : HubSpot, Attio, Zendesk, Freshdesk, Jira, Slack ou des outils internes. L'objectif est de connecter et d'améliorer ce que vous avez, pas de le remplacer.",
      },
      {
        q: "Et si quelque chose tombe en panne après le lancement ?",
        a: "Chaque projet comprend 30 jours de corrections gratuites. Si quelque chose que j'ai construit casse dans les 30 jours suivant le lancement, je le répare gratuitement. Je m'appuie sur des intégrations standard (API, webhooks, Make ou n8n), et non sur des bricolages fragiles qui ne fonctionnent que dans un seul environnement.",
      },
      {
        q: "Mon équipe pourra-t-elle maintenir le système une fois le projet terminé ?",
        a: "Oui. Je documente tout clairement : la logique, le flux, les cas limites. Vous n'êtes pas captif. Un support continu est disponible, mais facultatif.",
      },
      {
        q: "Pouvez-vous intégrer un outil en particulier ?",
        a: "S'il dispose d'une API ou prend en charge les webhooks, presque certainement. Mentionnez-le lors de votre Health Check et je vous le confirmerai.",
      },
      {
        q: "Que se passe-t-il concrètement pendant le Health Check gratuit ?",
        a: "Un appel de 30 minutes sur votre configuration actuelle, les points de friction et les endroits où l'automatisation ferait vraiment la différence. Ensuite, vous recevez un rapport écrit avec 2 à 3 recommandations concrètes, l'offre et le prix fixe qui vous conviennent, et les coûts mensuels de fonctionnement estimés. Pas de présentation commerciale. Aucune pression.",
      },
      {
        q: "Combien de temps dure un projet type ?",
        a: "La plupart des mises en place prennent 1 à 3 semaines, selon la complexité et la rapidité avec laquelle nous nous accordons sur les besoins. Je vous donne dès le départ un calendrier réaliste, pas un calendrier optimiste.",
      },
    ],
  },
  contact: {
    title: "Obtenez un Health Check gratuit",
    intro: "Un appel de 30 minutes, puis un rapport écrit.",
    cta: "Réserver un Health Check gratuit",
    email: "E-mail",
    upwork: "Avis Upwork",
  },
  footer: {
    blogNav: "Blog",
    allPosts: "Tous les articles",
    upworkReviews: "Avis Upwork",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    services: "Services",
    about: "À propos",
  },
  // About page and service pages (their text is in src/content/site/)
  site: {
    packagesTitle: "Forfait et prix",
    guidesTitle: "Guides sur ce sujet",
    otherServices: "Autres services",
    servicesTitle: "Services et prix",
  },
  categories: {
    services: { label: "Services", blurb: "Ce qui est construit : bots, routage et reporting." },
    helpdesks: { label: "Par helpdesk", blurb: "L'automatisation dans les outils que votre équipe utilise déjà." },
    channels: { label: "Par canal", blurb: "Des bots de support là où vos clients vous écrivent." },
    basics: { label: "Les bases", blurb: "Définitions, indicateurs et fonctionnement des transferts." },
    guides: { label: "Guides et conformité", blurb: "Comparatifs d'outils et règles européennes pour les bots de support." },
    crm: { label: "Automatisation des leads et du CRM", blurb: "Workflows, webhooks et API dans Attio et HubSpot." },
  },
  cookie: {
    text: "J'utilise des cookies de mesure d'audience et de mesure publicitaire pour comprendre comment les visiteurs trouvent et utilisent ce site.",
    privacy: "Politique de confidentialité",
    label: "Consentement aux cookies",
    decline: "Refuser",
    accept: "Accepter",
  },
  booking: {
    title: "Réservez un Health Check gratuit",
    description:
      "Un appel de 30 minutes avec moi, Roman, puis un rapport écrit. Sans engagement, sans argumentaire commercial.",
    about: "Objet : {topic}",
    close: "Fermer",
    fullName: "Nom complet",
    fullNamePlaceholder: "Votre nom",
    email: "E-mail professionnel",
    emailPlaceholder: "nom@example.com",
    company: "Nom de l'entreprise",
    companyPlaceholder: "Votre entreprise",
    meetingMethod: "Mode de rendez-vous préféré",
    methodPhone: "Téléphone",
    phone: "Numéro de téléphone",
    phonePlaceholder: "Numéro sans indicatif pays",
    searchCountry: "Rechercher un pays ou un indicatif...",
    noCountry: "Aucun pays trouvé.",
    telegram: "Lien ou nom d'utilisateur Telegram",
    telegramPlaceholder: "https://t.me/pseudo ou @pseudo",
    submitCalendar: "Continuer vers l'agenda",
    submitting: "Envoi en cours…",
    submit: "Réserver mon Health Check gratuit",
    nextCalendar: "Ensuite, vous choisissez un créneau dans mon agenda.",
    nextContact: "Je vous contacterai sous 24 heures pour convenir d'un créneau.",
    sendFailed: "Votre demande n'a pas abouti",
    networkError: "Veuillez réessayer dans un instant ou me contacter directement :",
    sentTitle: "Demande envoyée",
    sentCalendarTitle: "Presque terminé : choisissez un créneau",
    sentCalendar: "Choisissez maintenant un créneau qui vous convient dans mon agenda.",
    openCalendar: "Ouvrir mon agenda",
    sent: "Je vous recontacterai sous 24 heures pour convenir d'un créneau.",
    errors: {
      nameRequired: "Le nom complet est obligatoire",
      nameShort: "Le nom complet doit comporter au moins 2 caractères",
      nameLong: "Le nom complet doit comporter moins de 50 caractères",
      nameChars: "Le nom complet ne peut contenir que des lettres, des espaces, des points, des traits d'union et des apostrophes",
      emailRequired: "L'e-mail professionnel est obligatoire",
      emailInvalid: "Veuillez saisir une adresse e-mail valide",
      companyLength: "Le nom de l'entreprise doit comporter entre 2 et 50 caractères",
      phoneRequired: "Le numéro de téléphone est obligatoire",
      phoneChars: "Utilisez uniquement des chiffres, des espaces, des points, des tirets et des parenthèses",
      phoneDigits: "Le numéro de téléphone doit comporter de 6 à 15 chiffres",
      telegramRequired: "Le lien ou le nom d'utilisateur Telegram est obligatoire",
      telegramInvalid:
        "Veuillez saisir un lien Telegram valide (par ex. https://t.me/pseudo) ou un nom d'utilisateur (par ex. @pseudo)",
    },
  },
  seo: {
    home: "Accueil",
    byline: "Par Roman Zakharenko",
    factsChecked: "Faits vérifiés",
    translatedNote: "Traduit de l'anglais avec l'IA",
    readOriginal: "Lire l'original",
    howIWrite: "Comment j'écris les guides",
    aboutAuthor: "À propos de l'auteur",
    authorBio:
      "Je gère TascaLab seul : je construis et maintiens des automatisations de leads, de CRM et de support pour de petites équipes B2B, dans les outils qu'elles utilisent déjà. Les plateformes d'automatisation avec lesquelles je travaille sont n8n (auto-hébergé ou cloud) et Make. J'ai moi-même travaillé dans le support, à traiter des tickets et à construire des rapports à la main : je sais donc quelles parties de la journée d'une équipe l'automatisation doit prendre en charge.",
    atAGlance: "En bref",
    faqTitle: "Questions fréquentes",
    faqShort: "FAQ",
    ctaTitle: "Vous ne savez pas quoi automatiser en premier ?",
    ctaText:
      "Réservez un Health Check gratuit : un appel de 30 minutes et un rapport écrit avec 2 à 3 recommandations concrètes, un prix fixe et une estimation des coûts de fonctionnement. Sans argumentaire commercial.",
    ctaBook: "Réserver un Health Check gratuit",
    ctaUpwork: "Avis sur Upwork",
    sources: "Sources",
    onThisPage: "Sur cette page",
    related: "Voir aussi",
    readNext: "À lire ensuite",
    ctaPackages: "Voir les offres et les prix",
  },
  blog: {
    metaTitle: "Blog automatisation du support et du CRM | TascaLab",
    metaDescription:
      "Guides : chatbots IA de support, routage des tickets, automatisation Zendesk, Freshdesk, Jira, HubSpot et Attio, bots WhatsApp et Telegram, SLA et règles UE.",
    title: "Blog sur l'automatisation du support et du CRM",
    readArticle: "Lire l'article",
    all: "Tous",
    minRead: "{n} min de lecture",
    filterLabel: "Filtrer les articles par thème",
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
  tools,
};

export default fr;
