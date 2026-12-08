// About page and service pages, Dutch. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const nl: SitePages = {
  about: {
    navLabel: "Over mij",
    title: "Over Roman Zakharenko, specialist in AI-automatisering",
    description:
      "Roman Zakharenko runt TascaLab solo: hij bouwt en ondersteunt lead-, CRM- en supportautomatisering tegen vaste prijs voor kleine B2B-teams, in hun eigen tools.",
    eyebrow: "Over mij",
    h1: "Over Roman Zakharenko",
    intro:
      "Ik ben Roman Zakharenko, specialist in AI-automatisering. TascaLab bestaat alleen uit mij: elke automatisering baken ik af, bouw ik en ondersteun ik zelf, tegen een vaste prijs die we afspreken voordat het werk begint. Het meeste werk doe ik voor B2B-salesteams, e-commerce en fulfilmentoperaties, waarbij ik het CRM, de helpdesk en de outreachtools koppel die ze al gebruiken.",
    sections: [
      {
        heading: "Wat ik bouw",
        blocks: [
          { type: "p", text: "Ik automatiseer het repetitieve werk rond leads, CRM-records en supporttickets voor kleine B2B-teams:" },
          {
            type: "ul",
            items: [
              "Leadautomatisering: leads van websitebezoekers, formulieren en outreach-reacties worden door AI geclassificeerd, gescoord op je ideale klantprofiel en vastgelegd in je CRM, met meldingen voor je team.",
              "CRM-integratie: HubSpot of Attio gekoppeld aan outreach-, bel- en verrijkingstools, zodat reacties, gesprekken en transcripties bij de juiste deal terechtkomen.",
              "Supportautomatisering: chat- en voicebots, ticketroutering en -categorisering, en geautomatiseerde rapporten, gekoppeld aan Zendesk, Freshdesk of Jira.",
            ],
          },
          { type: "p", text: "Alles draait in de tools die je al gebruikt. Ik vraag niemand om over te stappen op een ander CRM of een andere helpdesk." },
        ],
      },
      {
        heading: "Mijn achtergrond",
        blocks: [
          {
            type: "p",
            text: "Ik heb zelf in support gewerkt: ik handelde tickets af en maakte rapportages met de hand, dus ik weet welke delen van de dag van een team automatisering moet overnemen en welke bij mensen moeten blijven. Dat bepaalt hoe ik bouw. Automatisering doet het repetitieve deel en geeft de rest door aan je team; ze vervangt het team niet.",
          },
        ],
      },
      {
        heading: "Recent werk",
        blocks: [
          {
            type: "ul",
            items: [
              "Outreach-reacties verwerken: AI classificeert elke lemlist-reactie en legt die vast bij de juiste deal in HubSpot en Attio, met meldingen in Slack, voor een B2B-salesteam dat reacties eerst met de hand vastlegde.",
              "Websitebezoekers scoren: elk geïdentificeerd bedrijf wordt gescoord op het ideale klantprofiel van de klant en vastgelegd in HubSpot, met een wekelijks overzicht gerangschikt op score.",
              "Migratie van automatiseringsplatform: toen het automatiseringsplatform van een team aankondigde ermee te stoppen, heb ik 20+ productieworkflows naar n8n verhuisd. Alles draaide vóór de deadline.",
            ],
          },
        ],
      },
      {
        heading: "Tools waarmee ik werk",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM en outreach: HubSpot, Attio, lemlist",
              "Helpdesks en teamchat: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Automatiseringsplatforms: n8n (self-hosted of cloud) en Make",
              "AI: taalmodellen zoals Claude van Anthropic voor classificatie, scoring en antwoorden; Retell AI voor voicebots",
              "Berichtenkanalen: WhatsApp, Telegram, Messenger en Instagram",
            ],
          },
        ],
      },
      {
        heading: "Hoe ik werk",
        blocks: [
          {
            type: "ul",
            items: [
              "Vaste prijs, één keer betaald. De prijs spreken we af na de gratis Health Check, voordat het werk begint. Geen abonnement.",
              "Jouw accounts, jouw data. Standaard draait de automatisering in je eigen accounts voor CRM, helpdesk, automatisering en AI, en alles is van jou.",
              "Volledige documentatie en overdracht, zodat je team kan onderhouden wat ik bouw. Je zit nergens aan vast.",
              "Eerlijke antwoorden. Is iets het automatiseren niet waard, dan zeg ik dat.",
              "30 dagen ondersteuning na de livegang. Gaat er in die periode iets kapot, dan los ik het op.",
            ],
          },
        ],
      },
      {
        heading: "Hoe ik de gidsen schrijf",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "De artikelen op deze site zijn geschreven voor de teams waarvoor ik bouw. Ik doe het onderzoek en schrijf de eerste versie met AI (Claude van Anthropic), op basis van de eigen documentatie van de leveranciers, en ik lees elke gids en keur hem goed voordat hij online gaat. Bij elk feit over een leverancier, een prijs of een regel staat de bron, onderaan het artikel, en bij elk artikel staat de datum waarop de feiten voor het laatst zijn gecontroleerd. Prijzen en limieten veranderen, dus ik controleer ze opnieuw en pas die datum alleen aan als ik dat ook echt heb gedaan. Alle taalversies behalve de Engelse, ook deze, zijn met AI uit het Engels vertaald, en elke vertaalde gids linkt naar het Engelse origineel.",
          },
        ],
      },
      {
        heading: "Reviews die je kunt controleren",
        blocks: [
          {
            type: "p",
            text: "Klanten die mij via Upwork hebben ingehuurd, hebben daar reviews achtergelaten. Ik citeer ze woordelijk op de homepage en link naar mijn Upwork-profiel, zodat je ze zelf kunt controleren.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Leadautomatisering",
      title: "AI-leadscoring en leadautomatisering voor HubSpot en Attio",
      description:
        "Leadautomatisering tegen vaste prijs voor kleine B2B-teams: AI classificeert en scoort leads van je site, formulieren of lemlist en zet ze in HubSpot of Attio.",
      eyebrow: "Leadautomatisering",
      h1: "Leadautomatisering en AI-leadscoring voor HubSpot en Attio",
      intro:
        "Ik bouw leadautomatisering die leads uit één bron haalt, zoals websitebezoekers, een formulier of outreach-reacties, elke lead door AI laat classificeren en scoren op je ideale klantprofiel, en het resultaat vastlegt in HubSpot of Attio met een melding aan je team. Het pakket Lead Capture & Scoring is een bouw tegen een vaste prijs ({{price:leadScoring}}, eenmalig), opgeleverd in 1–3 weken.",
      sections: [
        {
          heading: "Wat er wordt geautomatiseerd",
          blocks: [
            {
              type: "ul",
              items: [
                "Nieuwe leads uit één bron: websitebezoekers die op bedrijfsniveau worden geïdentificeerd, een formulier, of reacties op je outreachcampagnes.",
                "AI-classificatie, zodat elke reactie hetzelfde soort label krijgt: geïnteresseerd, nu niet, verkeerde persoon.",
                "Een fit-score op basis van je ideale klantprofiel: branche, bedrijfsgrootte, land, rol of de tools die een bedrijf gebruikt.",
                "De lead, het label en de score, weggeschreven naar het juiste record in HubSpot of Attio.",
                "Meldingen via e-mail of Slack, zodat de juiste persoon opvolgt zolang de lead nog warm is.",
              ],
            },
          ],
        },
        {
          heading: "Hoe werkt AI-leadscoring?",
          blocks: [
            {
              type: "p",
              text: "Een leadscore combineert fit-signalen, dus wie de lead is vergeleken met je ideale klantprofiel, en engagementsignalen, dus wat de lead doet: reacties, bezoeken, geboekte meetings. HubSpot heeft een eigen lead scoring tool in Marketing Hub of Sales Hub Professional en Enterprise. Attio heeft geen aparte scoringtool, maar de score kan in een number-attribuut staan dat een workflow of de API invult, of op sommige abonnementen in een formula-attribuut.",
            },
            {
              type: "p",
              text: "Zitten de signalen die ertoe doen buiten het CRM, zoals een outreach-reactie of een verrijkingsrecord, dan bereken ik de score in de automatisering en schrijf ik die via de API terug naar het CRM. Een taalmodel leest de reactie of het record en geeft er een label aan; de regels voor de score zijn van jou en worden vastgelegd voordat er gebouwd wordt.",
            },
          ],
        },
        {
          heading: "Wat je nodig hebt voordat we beginnen",
          blocks: [
            {
              type: "ul",
              items: [
                "Beheerderstoegang tot je CRM (HubSpot of Attio) en tot de leadbron, zoals lemlist of je formuliertool.",
                "Je ideale klantprofiel in gewone woorden: aan wie je verkoopt, en aan wie niet.",
                "Een plek voor meldingen: een Slack-kanaal of een e-mailadres.",
                "Accounts bij een AI-aanbieder en een automatiseringsplatform (n8n of Make) op naam van je bedrijf, zodat de opzet van jou is.",
              ],
            },
          ],
        },
        {
          heading: "Wat het draaien kost",
          blocks: [
            {
              type: "p",
              text: "De bouw betaal je één keer. Lopende kosten worden gefactureerd door de aanbieders van de tools, niet door mij: AI-gebruik, per token gefactureerd door je AI-aanbieder, en het automatiseringsplatform, ofwel n8n self-hosted (gratis software; de server betaal je wel), n8n Cloud vanaf € 20 per maand of Make vanaf $ 9 per maand (beide jaarlijks gefactureerd). Je Health Check-rapport schat ze in voor jouw volume.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Heb ik de betaalde lead scoring tool van HubSpot nodig?",
          a: "Niet per se. De eigen lead scoring tool van HubSpot vereist Marketing Hub of Sales Hub Professional of Enterprise. Een score die buiten HubSpot wordt berekend, kan in plaats daarvan via de API naar een contact- of bedrijfseigenschap worden geschreven; in de Health Check kijken we wat je abonnement toelaat.",
        },
        {
          q: "Werkt dit met Attio?",
          a: "Ja. Attio heeft geen aparte scoringtool, dus de score komt in een number-attribuut, geschreven door een workflow of via de API. Op de abonnementen Pro, Enterprise en Ultra kan een formula-attribuut ook automatisch punten optellen.",
        },
        {
          q: "Welke leadbronnen kun je koppelen?",
          a: "Eén bron per pakket Lead Capture & Scoring, zoals geïdentificeerde websitebezoekers, een formulier of reacties op lemlist-campagnes. Elke tool met een API of webhooks kan vrijwel zeker worden gekoppeld; ik bevestig de jouwe in de Health Check.",
        },
        {
          q: "Wat gebeurt er met de persoonsgegevens in leads en reacties?",
          a: "Standaard draait alles in je eigen accounts voor CRM, automatisering en AI, dus de gegevens blijven in systemen die jij beheert. Host ik een deel van de automatisering, dan tekenen we een verwerkersovereenkomst (art. 28 AVG) voordat er persoonsgegevens worden verwerkt.",
        },
      ],
    },
    crm: {
      navLabel: "CRM-automatisering",
      title: "CRM-automatisering en -integraties voor HubSpot en Attio",
      description:
        "CRM-integratie voor kleine B2B-teams, vaste prijs: HubSpot of Attio gekoppeld aan outreach-, bel- en verrijkingstools, activiteit vastgelegd bij de juiste deal.",
      eyebrow: "CRM-integratie & -automatisering",
      h1: "HubSpot en Attio: CRM-automatisering en integraties",
      intro:
        "Ik koppel je CRM, HubSpot of Attio, aan de tools eromheen: outreach, bellen en verrijking. Reacties, gesprekken en transcripties worden automatisch vastgelegd bij de juiste records, met foutafhandeling en meldingen. Het pakket CRM Integration koppelt twee tools voor {{price:crmIntegration}}, eenmalig; grotere klussen, zoals workflows verhuizen tussen automatiseringsplatforms, worden afgebakend als Custom Automation.",
      sections: [
        {
          heading: "Wat er wordt geautomatiseerd",
          blocks: [
            {
              type: "ul",
              items: [
                "Outreach-reacties, bijvoorbeeld uit lemlist, vastgelegd bij het juiste contact en de juiste deal.",
                "Gesprekken en transcripties uit je beltool gekoppeld aan de deal waar ze bij horen.",
                "Verrijkingsdata weggeschreven naar bedrijfs- en contactrecords.",
                "Dealfases en eigenschappen bijgewerkt wanneer er in een andere tool iets gebeurt.",
                "Workflowmigraties tussen automatiseringsplatforms, bijvoorbeeld naar n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot of Attio: wat verandert er aan de bouw?",
          blocks: [
            {
              type: "p",
              text: "Beide CRM's hebben een API en webhooks, dus het patroon is hetzelfde: een event in de ene tool start een workflow die het juiste record vindt en ernaar schrijft. De details verschillen. Welke HubSpot-workflows je kunt gebruiken, hangt af van je Hubs en hun edities, terwijl Attio het gebruik van zijn workflows in credits meet. Heeft de logica meer nodig dan de eigen workflows van het CRM toelaten, dan bouw ik de integratie in n8n of Make.",
            },
          ],
        },
        {
          heading: "Waarom integraties stukgaan, en hoe ik ze bouw",
          blocks: [
            {
              type: "p",
              text: "De meeste kapotte integraties falen stilletjes: een webhook gaat niet meer af, een token verloopt of een record kan niet worden gematcht, en het gat valt vaak niemand op. Elke bouw bevat foutafhandeling en meldingen, zodat een fout bij een mens terechtkomt, plus tests op randgevallen vóór de livegang en documentatie die je team kan volgen.",
            },
          ],
        },
        {
          heading: "Wat het draaien kost",
          blocks: [
            {
              type: "p",
              text: "De bouw betaal je één keer. Lopende kosten komen van je automatiseringsplatform: n8n self-hosted (gratis software; de server betaal je wel), n8n Cloud vanaf € 20 per maand of Make vanaf $ 9 per maand (beide jaarlijks gefactureerd). Er zijn geen AI-kosten, tenzij de integratie AI gebruikt om tekst te classificeren of samen te vatten.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Welke tools kun je aan HubSpot of Attio koppelen?",
          a: "Elke tool met een API of webhooks, en dat zijn de meeste outreach-, bel- en verrijkingstools. Neem de lijst mee naar je Health Check, dan bevestig ik ze een voor een.",
        },
        {
          q: "Moet ik overstappen op een ander CRM?",
          a: "Nee. Ik werk met het CRM dat je al gebruikt. Twijfel je tussen HubSpot en Attio, dan is mijn vergelijking van hun workflows, limieten, API en webhooks een goed startpunt.",
        },
        {
          q: "Kun je onze workflows van Zapier of Make naar n8n verhuizen?",
          a: "Ja. Migraties worden afgebakend als Custom Automation ({{price:custom}}, vaste prijs), omdat het werk afhangt van hoeveel workflows je hebt. In een recent project heb ik 20+ productieworkflows naar n8n verhuisd voordat het oude platform stopte.",
        },
        {
          q: "Van wie is de integratie als je klaar bent?",
          a: "Van jou. Ze draait in je eigen accounts, met volledige documentatie en overdracht, en 30 dagen ondersteuning na de livegang.",
        },
      ],
    },
    support: {
      navLabel: "Supportautomatisering",
      title: "Klantenservice-automatisering voor Zendesk, Freshdesk, Jira",
      description:
        "Klantenservice-automatisering tegen vaste prijs: AI-chat- en voicebots, ticketroutering en geautomatiseerde rapporten, gekoppeld aan Zendesk, Freshdesk of Jira.",
      eyebrow: "Supportautomatisering",
      h1: "Klantenservice-automatisering voor Zendesk, Freshdesk en Jira",
      intro:
        "Ik automatiseer het repetitieve deel van je klantenservice: chat- en voicebots die veelgestelde vragen beantwoorden en gesprekken aannemen, tickets die direct bij binnenkomst worden gerouteerd, getagd en geprioriteerd, en rapporten die volgens schema worden verstuurd, allemaal gekoppeld aan je helpdesk. Het pakket Support Automation kost {{price:supportAutomation}}, eenmalig te betalen, afhankelijk van wat erin zit.",
      sections: [
        {
          heading: "Wat er wordt geautomatiseerd",
          blocks: [
            {
              type: "ul",
              items: [
                "Chatbots op je website, WhatsApp, Telegram, Messenger of Instagram die veelgestelde vragen beantwoorden, klantgegevens verzamelen en de rest doorgeven aan je team.",
                "Voicebots die inkomende gesprekken aannemen, de triage doen en ze netjes overdragen aan je team.",
                "Ticketroutering: AI sorteert elk nieuw ticket op onderwerp en urgentie, zet tags en prioriteit en wijst de juiste groep toe.",
                "Geautomatiseerde rapporten: de supportmetrics die je team met de hand verzamelt, volgens schema verstuurd naar e-mail of Slack.",
              ],
            },
          ],
        },
        {
          heading: "Wat moet menselijk blijven?",
          blocks: [
            {
              type: "p",
              text: "Automatisering neemt het repetitieve deel over; mensen houden de rest. Complexe, dringende of gevoelige verzoeken gaan naar je team, met de gegevens die de bot al heeft verzameld, zodat de klant zichzelf niet hoeft te herhalen. De regels voor de overdracht spreken we af voordat er iets live gaat.",
            },
          ],
        },
        {
          heading: "Welke helpdesks en kanalen?",
          blocks: [
            {
              type: "p",
              text: "Ik bouw binnen Zendesk, Freshdesk en Jira Service Management, en koppel andere helpdesks die een API of webhooks hebben. Interne meldingen en escalaties lopen via Slack. Bots draaien op je website en op WhatsApp, Telegram, Messenger of Instagram.",
            },
          ],
        },
        {
          heading: "Wat het draaien kost",
          blocks: [
            {
              type: "ul",
              items: [
                "AI-gebruik, per token gefactureerd door je AI-aanbieder, bijv. Claude Haiku 5.5 vanaf $ 0,10 / $ 0,50 per miljoen input-/outputtokens (lijstprijzen van Anthropic, oktober 2026).",
                "Automatiseringsplatform: n8n self-hosted (gratis software; de server betaal je wel), n8n Cloud vanaf € 20 per maand of Make vanaf $ 9 per maand (beide jaarlijks gefactureerd).",
                "Alleen bij voicebots: kosten per minuut van het voiceplatform, bijv. Retell AI vanaf $ 0,07 per minuut, plus het AI-model en de telefoonlijn.",
                "Alleen bij WhatsApp: vanaf 1 oktober 2026 zijn 1.000 serviceberichten per maand per zakelijk nummer gratis, daarna geldt het tarief per bericht van Meta.",
              ],
            },
          ],
        },
        {
          heading: "Ik heb dit werk zelf met de hand gedaan",
          blocks: [
            {
              type: "p",
              text: "Ik heb zelf in support gewerkt, tickets afgehandeld en rapportages met de hand gemaakt, dus ik weet wat een supportteam vertraagt en voor welke onderdelen klanten nog steeds een mens willen.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Vervangt een bot mijn supportteam?",
          a: "Nee. Een bot beantwoordt de veelgestelde, repetitieve vragen en geeft al het andere door aan je team. Verwacht je dat AI je team vervangt, dan ben ik geen goede match.",
        },
        {
          q: "Moet ik overstappen op een andere helpdesk?",
          a: "Nee. De automatisering wordt gebouwd binnen de helpdesk die je al gebruikt, zoals Zendesk, Freshdesk of Jira Service Management.",
        },
        {
          q: "Hoe verhoudt een bouw zich tot een AI-agent die per oplossing rekent?",
          a: "AI-agents van helpdesks worden vaak per oplossing gefactureerd, dus de kosten groeien mee met je volume; een bouw betaal je één keer, plus de lopende kosten hierboven. Mijn gratis kostencalculator voor AI-supportagents vergelijkt beide bij jouw volume.",
        },
        {
          q: "Wat gebeurt er na de livegang?",
          a: "30 dagen ondersteuning zijn inbegrepen: gaat er iets kapot, dan los ik het op. Je krijgt documentatie, zodat je team de automatisering kan onderhouden; doorlopende ondersteuning is beschikbaar, maar optioneel.",
        },
      ],
    },
  },
};

export default nl;
