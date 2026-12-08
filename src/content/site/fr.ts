// About page and service pages, French. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const fr: SitePages = {
  about: {
    navLabel: "À propos",
    title: "Roman Zakharenko, spécialiste de l'automatisation IA",
    description:
      "Roman Zakharenko dirige seul TascaLab : il construit et suit des automatisations leads, CRM et support à prix fixe pour petites équipes B2B, dans leurs outils.",
    eyebrow: "À propos",
    h1: "À propos de Roman Zakharenko",
    intro:
      "Je suis Roman Zakharenko, spécialiste de l'automatisation IA. TascaLab, c'est moi seul : je cadre, je construis et j'assure moi-même le suivi de chaque automatisation, à un prix fixe convenu avant le début des travaux. Je travaille surtout avec des équipes commerciales B2B, des e-commerçants et des opérations logistiques, en connectant le CRM, le helpdesk et les outils d'outreach qu'ils utilisent déjà.",
    sections: [
      {
        heading: "Ce que je construis",
        blocks: [
          {
            type: "p",
            text: "J'automatise le travail répétitif autour des leads, des fiches CRM et des tickets de support pour les petites équipes B2B :",
          },
          {
            type: "ul",
            items: [
              "Automatisation des leads : les leads issus des visiteurs du site, des formulaires et des réponses d'outreach sont classés par IA, notés par rapport à votre profil client idéal et enregistrés dans votre CRM, avec des alertes pour votre équipe.",
              "Intégration CRM : HubSpot ou Attio connecté à vos outils d'outreach, de téléphonie et d'enrichissement, pour que réponses, appels et transcriptions arrivent sur la bonne affaire.",
              "Automatisation du support : chatbots et bots vocaux, routage et catégorisation des tickets, et rapports automatisés, connectés à Zendesk, Freshdesk ou Jira.",
            ],
          },
          {
            type: "p",
            text: "Tout tourne dans les outils que vous utilisez déjà. Je ne demande à personne de changer de CRM ou de helpdesk.",
          },
        ],
      },
      {
        heading: "Mon parcours",
        blocks: [
          {
            type: "p",
            text: "J'ai moi-même travaillé dans le support : j'ai traité des tickets et construit des rapports à la main, donc je sais quelles parties de la journée d'une équipe l'automatisation doit prendre en charge, et lesquelles doivent rester aux mains des personnes. C'est ce qui guide ma façon de construire. L'automatisation prend en charge la partie répétitive et confie le reste à votre équipe ; elle ne la remplace pas.",
          },
        ],
      },
      {
        heading: "Travaux récents",
        blocks: [
          {
            type: "ul",
            items: [
              "Traitement des réponses de prospection : l'IA classe chaque réponse lemlist et l'enregistre dans la bonne affaire dans HubSpot et Attio, avec des alertes Slack, pour une équipe commerciale B2B qui enregistrait auparavant les réponses à la main.",
              "Scoring des visiteurs du site : chaque entreprise identifiée est évaluée par rapport au profil client idéal du client et enregistrée dans HubSpot, avec un récapitulatif hebdomadaire classé par score.",
              "Migration de plateforme d'automatisation : quand la plateforme d'automatisation d'une équipe a annoncé sa fermeture, j'ai migré plus de 20 workflows en production vers n8n. Tout était en service avant la date limite.",
            ],
          },
        ],
      },
      {
        heading: "Les outils avec lesquels je travaille",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM et outreach : HubSpot, Attio, lemlist",
              "Helpdesks et messagerie d'équipe : Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Plateformes d'automatisation : n8n (auto-hébergé ou cloud) et Make",
              "IA : des modèles de langage comme Claude d'Anthropic pour la classification, le scoring et les réponses ; Retell AI pour les bots vocaux",
              "Canaux de messagerie : WhatsApp, Telegram, Messenger et Instagram",
            ],
          },
        ],
      },
      {
        heading: "Ma façon de travailler",
        blocks: [
          {
            type: "ul",
            items: [
              "Prix fixe, payé une seule fois. Le prix est convenu après le Health Check gratuit, avant le début des travaux. Sans abonnement.",
              "Vos comptes, vos données. Par défaut, l'automatisation tourne dans vos propres comptes CRM, helpdesk, d'automatisation et d'IA, et tout vous appartient.",
              "Documentation complète et passation, pour que votre équipe puisse maintenir ce que je construis. Vous n'êtes pas captif.",
              "Des réponses franches. Si quelque chose ne vaut pas la peine d'être automatisé, je vous le dirai.",
              "30 jours de support après le lancement. Si quelque chose casse pendant cette période, je le répare.",
            ],
          },
        ],
      },
      {
        heading: "Comment j'écris les guides",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "Les articles de ce site s'adressent aux équipes pour lesquelles je construis des automatisations. Je mène les recherches et rédige les guides avec l'IA (Claude, d'Anthropic), à partir de la documentation des éditeurs eux-mêmes, puis je relis et valide chaque guide avant sa mise en ligne. Chaque fait sur un éditeur, un prix ou une règle est accompagné de sa source, indiquée à la fin de l'article, et chaque article indique la date de la dernière vérification de ses faits. Les prix et les limites changent : je les revérifie, et je ne modifie cette date qu'une fois que c'est fait. Toutes les versions du site autres que l'anglais, y compris celle-ci, sont traduites de l'anglais avec l'IA, et chaque guide traduit renvoie à son original en anglais.",
          },
        ],
      },
      {
        heading: "Des avis vérifiables",
        blocks: [
          {
            type: "p",
            text: "Les clients qui m'ont engagé via Upwork y ont laissé des avis. Je les cite mot pour mot sur la page d'accueil, avec un lien vers mon profil Upwork, pour que vous puissiez les vérifier vous-même.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Automatisation des leads",
      title: "Lead scoring IA et automatisation des leads : HubSpot, Attio",
      description:
        "Automatisation des leads à prix fixe pour petites équipes B2B : leads (site, formulaire, lemlist) classés, notés par IA et enregistrés dans HubSpot ou Attio.",
      eyebrow: "Automatisation des leads",
      h1: "Automatisation des leads et lead scoring par IA pour HubSpot et Attio",
      intro:
        "Je construis des automatisations de leads qui récupèrent les leads d'une source, comme les visiteurs du site, un formulaire ou les réponses à vos campagnes d'outreach, font classer et noter chacun par l'IA selon votre profil client idéal, puis enregistrent le résultat dans HubSpot ou Attio avec une alerte pour votre équipe. L'offre Lead Capture & Scoring est un développement à prix fixe ({{price:leadScoring}}, payé une seule fois), livré en 1 à 3 semaines.",
      sections: [
        {
          heading: "Ce qui est automatisé",
          blocks: [
            {
              type: "ul",
              items: [
                "Les nouveaux leads d'une source : visiteurs du site identifiés par entreprise, un formulaire ou les réponses à vos campagnes d'outreach.",
                "Une classification par IA, pour que chaque réponse reçoive le même type d'étiquette : intéressé, pas maintenant, mauvaise personne.",
                "Un score de fit par rapport à votre profil client idéal : secteur, taille de l'entreprise, pays, fonction ou outils qu'utilise l'entreprise.",
                "Le lead, son étiquette et son score écrits dans la bonne fiche de HubSpot ou d'Attio.",
                "Des alertes par e-mail ou dans Slack, pour que la bonne personne relance le lead tant qu'il est chaud.",
              ],
            },
          ],
        },
        {
          heading: "Comment fonctionne le lead scoring par IA ?",
          blocks: [
            {
              type: "p",
              text: "Un lead score combine des signaux de fit, c'est-à-dire qui est le lead par rapport à votre profil client idéal, et des signaux d'engagement, c'est-à-dire ce que fait le lead : réponses, visites, rendez-vous pris. HubSpot propose son propre outil de lead scoring sur Marketing Hub ou Sales Hub Professional et Enterprise. Attio n'a pas d'outil de scoring dédié, mais un attribut nombre rempli par un workflow ou par l'API, ou, sur certains forfaits, un attribut formule peut contenir le score.",
            },
            {
              type: "p",
              text: "Quand les signaux qui comptent se trouvent hors du CRM, comme une réponse d'outreach ou une fiche d'enrichissement, je calcule le score dans l'automatisation et je l'écris dans le CRM via l'API. Un modèle de langage lit la réponse ou la fiche et l'étiquette ; les règles du score sont les vôtres, mises par écrit avant le développement.",
            },
          ],
        },
        {
          heading: "Ce qu'il vous faut avant de commencer",
          blocks: [
            {
              type: "ul",
              items: [
                "Un accès administrateur à votre CRM (HubSpot ou Attio) et à la source des leads, comme lemlist ou votre outil de formulaires.",
                "Votre profil client idéal en termes simples : à qui vous vendez, et à qui vous ne vendez pas.",
                "Un endroit pour les alertes : un canal Slack ou une adresse e-mail.",
                "Des comptes chez un fournisseur d'IA et sur une plateforme d'automatisation (n8n ou Make) au nom de votre entreprise, pour que la configuration vous appartienne.",
              ],
            },
          ],
        },
        {
          heading: "Les coûts de fonctionnement",
          blocks: [
            {
              type: "p",
              text: "Le développement est payé une seule fois. Les coûts de fonctionnement sont facturés par les fournisseurs des outils, pas par moi : l'utilisation de l'IA, facturée au token par votre fournisseur d'IA, et la plateforme d'automatisation, soit n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), soit n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement). Le rapport de votre Health Check les estime pour votre volume.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Ai-je besoin de l'outil de lead scoring payant de HubSpot ?",
          a: "Pas forcément. L'outil de lead scoring de HubSpot exige Marketing Hub ou Sales Hub Professional ou Enterprise. Un score calculé en dehors de HubSpot peut à la place être écrit dans une propriété de contact ou d'entreprise via l'API ; lors du Health Check, nous vérifions ce que permet votre forfait.",
        },
        {
          q: "Est-ce que cela fonctionne avec Attio ?",
          a: "Oui. Attio n'a pas d'outil de scoring dédié : le score va donc dans un attribut nombre, écrit par un workflow ou via l'API. Sur les forfaits Pro, Enterprise et Ultra, un attribut formule peut aussi additionner les points automatiquement.",
        },
        {
          q: "Quelles sources de leads pouvez-vous connecter ?",
          a: "Une source par offre Lead Capture & Scoring, comme les visiteurs identifiés du site, un formulaire ou les réponses aux campagnes lemlist. Tout outil doté d'une API ou de webhooks peut presque certainement être connecté ; je vous confirme le vôtre lors du Health Check.",
        },
        {
          q: "Que deviennent les données personnelles contenues dans les leads et les réponses ?",
          a: "Par défaut, tout tourne dans vos propres comptes CRM, d'automatisation et d'IA : les données restent donc dans des systèmes que vous contrôlez. Si j'héberge une partie de l'automatisation, nous signons un contrat de sous-traitance (article 28 du RGPD) avant tout traitement de données personnelles.",
        },
      ],
    },
    crm: {
      navLabel: "Automatisation CRM",
      title: "Intégration et automatisation CRM : HubSpot et Attio",
      description:
        "Intégration CRM à prix fixe pour petites équipes B2B : HubSpot ou Attio relié à vos outils d'outreach, d'appels et d'enrichissement, l'activité sur le bon deal.",
      eyebrow: "Intégration et automatisation CRM",
      h1: "Automatisation et intégrations CRM pour HubSpot et Attio",
      intro:
        "Je connecte votre CRM, HubSpot ou Attio, aux outils qui l'entourent : outreach, téléphonie et enrichissement. Réponses, appels et transcriptions sont enregistrés automatiquement sur les bonnes fiches, avec gestion des erreurs et alertes. L'offre CRM Integration connecte deux outils pour {{price:crmIntegration}} en paiement unique ; les projets plus importants, comme la migration de workflows entre plateformes d'automatisation, sont chiffrés en Custom Automation.",
      sections: [
        {
          heading: "Ce qui est automatisé",
          blocks: [
            {
              type: "ul",
              items: [
                "Les réponses d'outreach, par exemple depuis lemlist, enregistrées sur le bon contact et la bonne affaire.",
                "Les appels et transcriptions de votre outil de téléphonie rattachés à l'affaire à laquelle ils appartiennent.",
                "Les données d'enrichissement écrites dans les fiches entreprise et contact.",
                "Les étapes et propriétés des affaires mises à jour quand quelque chose se produit dans un autre outil.",
                "Les migrations de workflows entre plateformes d'automatisation, par exemple vers n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot ou Attio : qu'est-ce qui change dans le développement ?",
          blocks: [
            {
              type: "p",
              text: "Les deux CRM disposent d'une API et de webhooks, le principe est donc le même : un événement dans un outil déclenche un workflow qui trouve la bonne fiche et y écrit. Les détails diffèrent. Les workflows HubSpot dont vous disposez dépendent de vos Hubs et de leurs éditions, tandis qu'Attio décompte ses workflows en crédits. Quand la logique demande plus que ce que permettent les workflows natifs du CRM, je construis l'intégration dans n8n ou Make.",
            },
          ],
        },
        {
          heading: "Pourquoi les intégrations cassent, et comment je les construis",
          blocks: [
            {
              type: "p",
              text: "La plupart des intégrations défaillantes tombent en panne sans bruit : un webhook cesse de se déclencher, un token expire ou une fiche ne peut pas être rapprochée, et le trou passe souvent inaperçu. Chaque développement inclut une gestion des erreurs et des alertes, pour qu'une panne parvienne à une personne, ainsi que des tests des cas limites avant le lancement et une documentation que votre équipe peut suivre.",
            },
          ],
        },
        {
          heading: "Les coûts de fonctionnement",
          blocks: [
            {
              type: "p",
              text: "Le développement est payé une seule fois. Les coûts de fonctionnement viennent de votre plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement). Il n'y a pas de frais d'IA, sauf si l'intégration utilise l'IA pour classer ou résumer du texte.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Quels outils pouvez-vous connecter à HubSpot ou Attio ?",
          a: "Tout outil doté d'une API ou de webhooks, ce qui couvre la plupart des outils d'outreach, de téléphonie et d'enrichissement. Apportez la liste à votre Health Check et je vous confirmerai chacun d'eux.",
        },
        {
          q: "Dois-je changer de CRM ?",
          a: "Non. Je travaille avec le CRM que vous utilisez déjà. Si vous hésitez entre HubSpot et Attio, mon comparatif de leurs workflows, limites, API et webhooks est un bon point de départ.",
        },
        {
          q: "Pouvez-vous migrer nos workflows de Zapier ou Make vers n8n ?",
          a: "Oui. Les migrations sont chiffrées en Custom Automation ({{price:custom}}, prix fixe), car le travail dépend du nombre de workflows que vous avez. Lors d'un projet récent, j'ai migré plus de 20 workflows en production vers n8n avant la fermeture de l'ancienne plateforme.",
        },
        {
          q: "À qui appartient l'intégration une fois le projet terminé ?",
          a: "À vous. Elle tourne dans vos propres comptes, avec une documentation complète et une passation, et 30 jours de support après le lancement.",
        },
      ],
    },
    support: {
      navLabel: "Automatisation du support",
      title: "Automatisation du support client : Zendesk, Freshdesk, Jira",
      description:
        "Automatisation du support client à prix fixe : chatbots et bots vocaux IA, routage des tickets et rapports automatisés, connectés à Zendesk, Freshdesk ou Jira.",
      eyebrow: "Automatisation du support",
      h1: "Automatisation du support client pour Zendesk, Freshdesk et Jira",
      intro:
        "J'automatise la partie répétitive du support client : des chatbots et bots vocaux qui répondent aux questions et appels courants, des tickets routés, tagués et priorisés dès leur arrivée, et des rapports envoyés selon un planning, le tout connecté à votre helpdesk. L'offre Support Automation coûte {{price:supportAutomation}} en paiement unique, selon ce qu'elle inclut.",
      sections: [
        {
          heading: "Ce qui est automatisé",
          blocks: [
            {
              type: "ul",
              items: [
                "Des chatbots sur votre site, WhatsApp, Telegram, Messenger ou Instagram qui répondent aux questions courantes, recueillent les informations du client et transmettent le reste à votre équipe.",
                "Des bots vocaux qui répondent aux appels entrants, les trient et les transfèrent proprement à votre équipe.",
                "Le routage des tickets : l'IA classe chaque nouveau ticket selon le sujet et l'urgence, définit les tags et la priorité, et l'attribue au bon groupe.",
                "Des rapports automatisés : les indicateurs de support que votre équipe extrait à la main, envoyés par e-mail ou dans Slack selon un planning.",
              ],
            },
          ],
        },
        {
          heading: "Qu'est-ce qui doit rester humain ?",
          blocks: [
            {
              type: "p",
              text: "L'automatisation prend la partie répétitive ; les personnes gardent le reste. Les demandes complexes, urgentes ou sensibles vont à votre équipe avec les informations que le bot a déjà recueillies, pour que le client n'ait pas à se répéter. Nous convenons des règles de transfert avant toute mise en service.",
            },
          ],
        },
        {
          heading: "Quels helpdesks et quels canaux ?",
          blocks: [
            {
              type: "p",
              text: "Je construis dans Zendesk, Freshdesk et Jira Service Management, et je connecte d'autres helpdesks dotés d'une API ou de webhooks. Slack transmet les alertes internes et les escalades. Les bots tournent sur votre site et sur WhatsApp, Telegram, Messenger ou Instagram.",
            },
          ],
        },
        {
          heading: "Les coûts de fonctionnement",
          blocks: [
            {
              type: "ul",
              items: [
                "Utilisation de l'IA, facturée au token par votre fournisseur d'IA, par ex. Claude Haiku 5.5 à partir de 0,10 $ / 0,50 $ par million de tokens en entrée / en sortie (prix catalogue d'Anthropic, octobre 2026).",
                "Plateforme d'automatisation : n8n auto-hébergé (logiciel gratuit ; vous payez le serveur), n8n Cloud à partir de 20 €/mois ou Make à partir de 9 $/mois (tous deux facturés annuellement).",
                "Bots vocaux uniquement : frais à la minute de la plateforme vocale, par ex. Retell AI à partir de 0,07 $ la minute, plus le modèle d'IA et la ligne téléphonique.",
                "WhatsApp uniquement : à partir du 1er octobre 2026, 1 000 messages de service gratuits par mois et par numéro professionnel, puis le tarif de Meta par message.",
              ],
            },
          ],
        },
        {
          heading: "J'ai fait ce travail à la main",
          blocks: [
            {
              type: "p",
              text: "J'ai moi-même travaillé dans le support, à traiter des tickets et à construire des rapports à la main : je sais donc ce qui ralentit une équipe support, et pour quelles parties les clients veulent encore avoir affaire à une personne.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Un bot va-t-il remplacer mon équipe support ?",
          a: "Non. Il répond aux questions courantes et répétitives, et transmet tout le reste à votre équipe. Si vous attendez de l'IA qu'elle remplace votre équipe, je ne suis pas la bonne personne.",
        },
        {
          q: "Dois-je changer de helpdesk ?",
          a: "Non. L'automatisation est construite dans le helpdesk que vous utilisez déjà, comme Zendesk, Freshdesk ou Jira Service Management.",
        },
        {
          q: "Comment un développement se compare-t-il à un agent IA facturé à la résolution ?",
          a: "Les agents IA des helpdesks sont souvent facturés à la résolution : le coût augmente donc avec votre volume. Un développement est payé une seule fois, plus les coûts de fonctionnement ci-dessus. Mon calculateur gratuit du coût d'un agent IA de support compare les deux à votre volume.",
        },
        {
          q: "Que se passe-t-il après le lancement ?",
          a: "30 jours de support sont inclus : si quelque chose casse, je le répare. Vous recevez une documentation pour que votre équipe puisse maintenir l'automatisation ; un support continu est disponible, mais facultatif.",
        },
      ],
    },
  },
};

export default fr;
