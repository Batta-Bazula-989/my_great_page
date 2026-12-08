// About page and service pages, German. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const de: SitePages = {
  about: {
    navLabel: "Über mich",
    title: "Über Roman Zakharenko, Spezialist für KI-Automatisierung",
    description:
      "Roman Zakharenko betreibt TascaLab allein: Er baut und betreut Lead-, CRM- und Support-Automatisierung zum Festpreis für kleine B2B-Teams, in ihren Tools.",
    eyebrow: "Über mich",
    h1: "Über Roman Zakharenko",
    intro:
      "Ich bin Roman Zakharenko, Spezialist für KI-Automatisierung. TascaLab, das bin nur ich: Ich plane, baue und betreue jede Automatisierung selbst, zu einem Festpreis, der vor Arbeitsbeginn vereinbart wird. Die meisten meiner Projekte entstehen für B2B-Vertriebsteams, E-Commerce- und Fulfillment-Betriebe: Ich verbinde das CRM, den Helpdesk und die Outreach-Tools, die sie bereits nutzen.",
    sections: [
      {
        heading: "Was ich baue",
        blocks: [
          { type: "p", text: "Ich automatisiere die wiederkehrende Arbeit rund um Leads, CRM-Datensätze und Support-Tickets für kleine B2B-Teams:" },
          {
            type: "ul",
            items: [
              "Lead-Automatisierung: Leads von Website-Besuchern, aus Formularen und Outreach-Antworten werden von KI klassifiziert, gegen Ihr ideales Kundenprofil bewertet und in Ihrem CRM erfasst, mit Benachrichtigungen an Ihr Team.",
              "CRM-Integration: HubSpot oder Attio verbunden mit Outreach-, Telefonie- und Anreicherungstools, damit Antworten, Anrufe und Transkripte beim richtigen Deal landen.",
              "Support-Automatisierung: Chat- und Voicebots, Ticket-Routing und Kategorisierung sowie automatische Reports, angebunden an Zendesk, Freshdesk oder Jira.",
            ],
          },
          { type: "p", text: "Alles läuft in den Tools, die Sie bereits nutzen. Ich verlange von niemandem, sein CRM oder seinen Helpdesk zu wechseln." },
        ],
      },
      {
        heading: "Mein Hintergrund",
        blocks: [
          {
            type: "p",
            text: "Ich habe selbst im Support gearbeitet: Ich habe Tickets bearbeitet und Reports von Hand erstellt. Daher weiß ich, welche Teile des Arbeitstags eines Teams die Automatisierung übernehmen sollte und welche bei den Menschen bleiben sollten. Das prägt, wie ich baue. Die Automatisierung übernimmt den wiederkehrenden Teil und übergibt den Rest an Ihr Team; sie ersetzt das Team nicht.",
          },
        ],
      },
      {
        heading: "Aktuelle Projekte",
        blocks: [
          {
            type: "ul",
            items: [
              "Outreach-Antworten verarbeiten: KI klassifiziert jede lemlist-Antwort und ordnet sie dem richtigen Deal in HubSpot und Attio zu, mit Slack-Benachrichtigungen – für ein B2B-Vertriebsteam, das Antworten zuvor von Hand übertragen hat.",
              "Website-Besucher bewerten: Jedes identifizierte Unternehmen wird gegen das ideale Kundenprofil des Kunden bewertet und in HubSpot erfasst, dazu kommt eine wöchentliche Übersicht, sortiert nach Score.",
              "Migration der Automatisierungsplattform: Als die Automatisierungsplattform eines Teams ihre Abschaltung ankündigte, habe ich über 20 produktive Workflows zu n8n migriert. Alles lief vor Ablauf der Frist.",
            ],
          },
        ],
      },
      {
        heading: "Tools, mit denen ich arbeite",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM und Outreach: HubSpot, Attio, lemlist",
              "Helpdesks und Team-Chat: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Automatisierungsplattformen: n8n (selbst gehostet oder in der Cloud) und Make",
              "KI: Sprachmodelle wie Claude von Anthropic für Klassifizierung, Scoring und Antworten; Retell AI für Voicebots",
              "Messaging-Kanäle: WhatsApp, Telegram, Messenger und Instagram",
            ],
          },
        ],
      },
      {
        heading: "Wie ich arbeite",
        blocks: [
          {
            type: "ul",
            items: [
              "Festpreis, einmal bezahlt. Der Preis wird nach dem kostenlosen Health Check vereinbart, bevor die Arbeit beginnt. Keine laufende Pauschale.",
              "Ihre Konten, Ihre Daten. Standardmäßig läuft die Automatisierung in Ihren eigenen CRM-, Helpdesk-, Automatisierungs- und KI-Konten, und alles gehört Ihnen.",
              "Vollständige Dokumentation und Übergabe, damit Ihr Team warten kann, was ich baue. Keine Abhängigkeit.",
              "Klare Antworten. Wenn sich eine Automatisierung nicht lohnt, sage ich es Ihnen.",
              "30 Tage Support nach dem Launch. Fällt in diesem Zeitraum etwas aus, behebe ich es.",
            ],
          },
        ],
      },
      {
        heading: "Wie ich die Ratgeber schreibe",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "Die Artikel auf dieser Website sind für die Teams geschrieben, für die ich baue. Ich recherchiere und entwerfe sie mit KI (Claude von Anthropic) auf Grundlage der Dokumentation der Anbieter selbst, und ich lese und gebe jeden Ratgeber frei, bevor er online geht. Jede Angabe zu einem Anbieter, einem Preis oder einer Regel ist mit ihrer Quelle belegt, die am Ende des Artikels steht, und jeder Artikel zeigt das Datum, an dem seine Fakten zuletzt geprüft wurden. Preise und Limits ändern sich; deshalb prüfe ich sie erneut und ändere dieses Datum nur, wenn ich das getan habe. Alle Sprachfassungen außer der englischen, auch diese, werden mit KI aus dem Englischen übersetzt, und jeder übersetzte Ratgeber verlinkt auf sein englisches Original.",
          },
        ],
      },
      {
        heading: "Bewertungen, die Sie prüfen können",
        blocks: [
          {
            type: "p",
            text: "Kunden, die mich über Upwork beauftragt haben, haben dort Bewertungen hinterlassen. Ich zitiere sie wörtlich auf der Startseite und verlinke mein Upwork-Profil, damit Sie sie selbst prüfen können.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Lead-Automatisierung",
      title: "KI-Lead-Scoring & Lead-Automatisierung für HubSpot und Attio",
      description:
        "Lead-Automatisierung zum Festpreis für kleine B2B-Teams: KI klassifiziert und bewertet Leads aus Website, Formular oder lemlist, erfasst in HubSpot oder Attio.",
      eyebrow: "Lead-Automatisierung",
      h1: "Lead-Automatisierung und KI-Lead-Scoring für HubSpot und Attio",
      intro:
        "Ich baue Lead-Automatisierungen, die Leads aus einer Quelle übernehmen, etwa Website-Besucher, ein Formular oder Outreach-Antworten, jeden Lead von KI klassifizieren und gegen Ihr ideales Kundenprofil bewerten lassen und das Ergebnis in HubSpot oder Attio erfassen, mit einer Benachrichtigung an Ihr Team. Das Paket Lead Capture & Scoring ist ein Projekt zum Festpreis ({{price:leadScoring}}, einmal bezahlt), umgesetzt in 1–3 Wochen.",
      sections: [
        {
          heading: "Was automatisiert wird",
          blocks: [
            {
              type: "ul",
              items: [
                "Neue Leads aus einer Quelle: nach Unternehmen identifizierte Website-Besucher, ein Formular oder Antworten auf Ihre Outreach-Kampagnen.",
                "KI-Klassifizierung, damit jede Antwort dieselbe Art von Label bekommt: interessiert, jetzt nicht, falsche Person.",
                "Ein Fit-Score gegen Ihr ideales Kundenprofil: Branche, Unternehmensgröße, Land, Rolle oder die Tools, die ein Unternehmen nutzt.",
                "Der Lead, sein Label und sein Score, geschrieben in den richtigen Datensatz in HubSpot oder Attio.",
                "Benachrichtigungen per E-Mail oder Slack, damit die richtige Person nachfasst, solange der Lead warm ist.",
              ],
            },
          ],
        },
        {
          heading: "Wie funktioniert KI-Lead-Scoring?",
          blocks: [
            {
              type: "p",
              text: "Ein Lead-Score kombiniert Fit-Signale, also wer der Lead ist, verglichen mit Ihrem idealen Kundenprofil, und Engagement-Signale, also was der Lead tut: Antworten, Besuche, gebuchte Termine. HubSpot hat ein eigenes Lead-Scoring-Tool in Marketing Hub oder Sales Hub Professional und Enterprise. Attio hat kein dediziertes Scoring-Tool, aber ein Zahl-Attribut, das ein Workflow oder die API füllt, oder in manchen Tarifen ein Formel-Attribut, kann den Score aufnehmen.",
            },
            {
              type: "p",
              text: "Wenn die entscheidenden Signale außerhalb des CRM liegen, etwa eine Outreach-Antwort oder ein Anreicherungsdatensatz, berechne ich den Score in der Automatisierung und schreibe ihn über die API zurück ins CRM. Ein Sprachmodell liest die Antwort oder den Datensatz und vergibt ein Label; die Regeln für den Score legen Sie fest, schriftlich und vor der Umsetzung.",
            },
          ],
        },
        {
          heading: "Was Sie vor dem Start brauchen",
          blocks: [
            {
              type: "ul",
              items: [
                "Admin-Zugang zu Ihrem CRM (HubSpot oder Attio) und zur Lead-Quelle, etwa lemlist oder Ihrem Formular-Tool.",
                "Ihr ideales Kundenprofil in einfachen Worten: an wen Sie verkaufen und an wen nicht.",
                "Einen Ort für Benachrichtigungen: einen Slack-Channel oder eine E-Mail-Adresse.",
                "Konten bei einem KI-Anbieter und einer Automatisierungsplattform (n8n oder Make) auf den Namen Ihres Unternehmens, damit das Setup Ihnen gehört.",
              ],
            },
          ],
        },
        {
          heading: "Was der Betrieb kostet",
          blocks: [
            {
              type: "p",
              text: "Die Umsetzung wird einmal bezahlt. Laufende Kosten berechnen die Tool-Anbieter, nicht ich: die KI-Nutzung, die Ihr KI-Anbieter pro Token abrechnet, und die Automatisierungsplattform, also n8n selbst gehostet (kostenlose Software; Sie zahlen für den Server), n8n Cloud ab 20 €/Monat oder Make ab 9 $/Monat (jeweils bei jährlicher Abrechnung). Ihr Health-Check-Bericht schätzt diese Kosten für Ihr Volumen.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Brauche ich HubSpots kostenpflichtiges Lead-Scoring-Tool?",
          a: "Nicht unbedingt. HubSpots eigenes Lead-Scoring-Tool setzt Marketing Hub oder Sales Hub Professional oder Enterprise voraus. Ein außerhalb von HubSpot berechneter Score lässt sich stattdessen über die API in eine Kontakt- oder Unternehmenseigenschaft schreiben; im Health Check prüfen wir, was Ihr Tarif erlaubt.",
        },
        {
          q: "Funktioniert das mit Attio?",
          a: "Ja. Attio hat kein dediziertes Scoring-Tool, daher kommt der Score in ein Zahl-Attribut, geschrieben von einem Workflow oder über die API. In den Tarifen Pro, Enterprise und Ultra kann zusätzlich ein Formel-Attribut Punkte automatisch addieren.",
        },
        {
          q: "Welche Lead-Quellen können Sie anbinden?",
          a: "Eine Quelle pro Paket Lead Capture & Scoring, etwa identifizierte Website-Besucher, ein Formular oder Antworten auf lemlist-Kampagnen. Jedes Tool mit API oder Webhooks lässt sich mit ziemlicher Sicherheit anbinden; Ihres bestätige ich im Health Check.",
        },
        {
          q: "Was passiert mit den personenbezogenen Daten in Leads und Antworten?",
          a: "Standardmäßig läuft alles in Ihren eigenen CRM-, Automatisierungs- und KI-Konten, sodass die Daten in Systemen bleiben, die Sie kontrollieren. Wenn ich einen Teil der Automatisierung hoste, unterzeichnen wir einen Auftragsverarbeitungsvertrag (Art. 28 DSGVO), bevor personenbezogene Daten verarbeitet werden.",
        },
      ],
    },
    crm: {
      navLabel: "CRM-Automatisierung",
      title: "HubSpot & Attio: CRM-Automatisierung und Integrationen",
      description:
        "CRM-Integration zum Festpreis für kleine B2B-Teams: HubSpot oder Attio mit Outreach-, Telefon- und Anreicherungstools verbunden, Aktivitäten am richtigen Deal.",
      eyebrow: "CRM-Integration & -Automatisierung",
      h1: "CRM-Automatisierung und Integrationen für HubSpot und Attio",
      intro:
        "Ich verbinde Ihr CRM, HubSpot oder Attio, mit den Tools drumherum: Outreach, Telefonie und Anreicherung. Antworten, Anrufe und Transkripte werden automatisch den richtigen Datensätzen zugeordnet, mit Fehlerbehandlung und Benachrichtigungen. Das Paket CRM Integration verbindet zwei Tools für {{price:crmIntegration}}, einmal bezahlt; größere Projekte, etwa die Migration von Workflows zwischen Automatisierungsplattformen, werden als Custom Automation geplant.",
      sections: [
        {
          heading: "Was automatisiert wird",
          blocks: [
            {
              type: "ul",
              items: [
                "Outreach-Antworten, zum Beispiel aus lemlist, erfasst beim richtigen Kontakt und Deal.",
                "Anrufe und Transkripte aus Ihrem Telefonie-Tool, angehängt an den Deal, zu dem sie gehören.",
                "Anreicherungsdaten, geschrieben in Unternehmens- und Kontaktdatensätze.",
                "Deal-Phasen und Eigenschaften, aktualisiert, wenn in einem anderen Tool etwas passiert.",
                "Workflow-Migrationen zwischen Automatisierungsplattformen, zum Beispiel zu n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot oder Attio: Was ändert sich bei der Umsetzung?",
          blocks: [
            {
              type: "p",
              text: "Beide CRMs haben eine API und Webhooks, das Muster ist also dasselbe: Ein Ereignis in einem Tool startet einen Workflow, der den richtigen Datensatz findet und hineinschreibt. Die Details unterscheiden sich. Welche HubSpot-Workflows Sie nutzen können, hängt von Ihren Hubs und deren Editionen ab, während Attio seine Workflows über Credits bemisst. Wenn die Logik mehr braucht, als die eigenen Workflows des CRM erlauben, baue ich die Integration in n8n oder Make.",
            },
          ],
        },
        {
          heading: "Warum Integrationen ausfallen und wie ich sie baue",
          blocks: [
            {
              type: "p",
              text: "Die meisten defekten Integrationen fallen still aus: Ein Webhook feuert nicht mehr, ein Token läuft ab oder ein Datensatz lässt sich nicht zuordnen, und die Lücke bleibt oft unbemerkt. Jede Umsetzung umfasst Fehlerbehandlung und Benachrichtigungen, damit ein Fehler bei einem Menschen ankommt, dazu Tests von Grenzfällen vor dem Launch und eine Dokumentation, der Ihr Team folgen kann.",
            },
          ],
        },
        {
          heading: "Was der Betrieb kostet",
          blocks: [
            {
              type: "p",
              text: "Die Umsetzung wird einmal bezahlt. Laufende Kosten entstehen durch Ihre Automatisierungsplattform: n8n selbst gehostet (kostenlose Software; Sie zahlen für den Server), n8n Cloud ab 20 €/Monat oder Make ab 9 $/Monat (jeweils bei jährlicher Abrechnung). KI-Kosten fallen nur an, wenn die Integration KI nutzt, um Text zu klassifizieren oder zusammenzufassen.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Welche Tools können Sie mit HubSpot oder Attio verbinden?",
          a: "Jedes Tool mit API oder Webhooks, und das deckt die meisten Outreach-, Telefonie- und Anreicherungstools ab. Bringen Sie die Liste zu Ihrem Health Check mit, dann bestätige ich jedes einzelne.",
        },
        {
          q: "Muss ich mein CRM wechseln?",
          a: "Nein. Ich arbeite mit dem CRM, das Sie bereits nutzen. Wenn Sie zwischen HubSpot und Attio wählen, ist mein Vergleich ihrer Workflows, Limits, API und Webhooks ein guter Ausgangspunkt.",
        },
        {
          q: "Können Sie unsere Workflows von Zapier oder Make zu n8n migrieren?",
          a: "Ja. Migrationen laufen als Custom Automation ({{price:custom}}, Festpreis), weil der Aufwand davon abhängt, wie viele Workflows Sie haben. In einem aktuellen Projekt habe ich über 20 produktive Workflows zu n8n migriert, bevor die alte Plattform abgeschaltet wurde.",
        },
        {
          q: "Wem gehört die Integration, wenn Sie fertig sind?",
          a: "Ihnen. Sie läuft in Ihren eigenen Konten, mit vollständiger Dokumentation und Übergabe sowie 30 Tagen Support nach dem Launch.",
        },
      ],
    },
    support: {
      navLabel: "Support-Automatisierung",
      title: "Kundensupport-Automatisierung für Zendesk, Freshdesk, Jira",
      description:
        "Kundensupport-Automatisierung zum Festpreis: KI-Chat- und Voicebots, Ticket-Routing und automatische Reports, angebunden an Zendesk, Freshdesk oder Jira.",
      eyebrow: "Support-Automatisierung",
      h1: "Kundensupport-Automatisierung für Zendesk, Freshdesk und Jira",
      intro:
        "Ich automatisiere den wiederkehrenden Teil des Kundensupports: Chat- und Voicebots, die häufige Fragen und Anrufe beantworten, Tickets, die beim Eingang sofort geroutet, getaggt und priorisiert werden, und Reports, die nach Zeitplan verschickt werden, alles angebunden an Ihren Helpdesk. Das Paket Support Automation kostet {{price:supportAutomation}}, einmal bezahlt, je nachdem, was es umfasst.",
      sections: [
        {
          heading: "Was automatisiert wird",
          blocks: [
            {
              type: "ul",
              items: [
                "Chatbots auf Ihrer Website, bei WhatsApp, Telegram, Messenger oder Instagram, die häufige Fragen beantworten, Kundenangaben erfassen und den Rest an Ihr Team übergeben.",
                "Voicebots, die eingehende Anrufe entgegennehmen, triagieren und sauber an Ihr Team übergeben.",
                "Ticket-Routing: KI sortiert jedes neue Ticket nach Thema und Dringlichkeit, setzt Tags und Priorität und weist die richtige Gruppe zu.",
                "Automatische Reports: die Support-Kennzahlen, die Ihr Team von Hand zusammenträgt, nach Zeitplan per E-Mail oder in Slack verschickt.",
              ],
            },
          ],
        },
        {
          heading: "Was sollte menschlich bleiben?",
          blocks: [
            {
              type: "p",
              text: "Die Automatisierung übernimmt den wiederkehrenden Teil; Menschen behalten den Rest. Komplexe, dringende oder heikle Anfragen gehen mit den Angaben, die der Bot bereits erfasst hat, an Ihr Team, damit der Kunde sich nicht wiederholen muss. Die Regeln für die Übergabe legen wir fest, bevor etwas live geht.",
            },
          ],
        },
        {
          heading: "Welche Helpdesks und Kanäle?",
          blocks: [
            {
              type: "p",
              text: "Ich baue in Zendesk, Freshdesk und Jira Service Management und binde andere Helpdesks an, die eine API oder Webhooks haben. Slack übernimmt interne Benachrichtigungen und Eskalationen. Bots laufen auf Ihrer Website und bei WhatsApp, Telegram, Messenger oder Instagram.",
            },
          ],
        },
        {
          heading: "Was der Betrieb kostet",
          blocks: [
            {
              type: "ul",
              items: [
                "KI-Nutzung, von Ihrem KI-Anbieter pro Token abgerechnet, z. B. Claude Haiku 5.5 ab 0,10 $ / 0,50 $ pro Million Input-/Output-Tokens (Listenpreise von Anthropic, Oktober 2026).",
                "Automatisierungsplattform: n8n selbst gehostet (kostenlose Software; Sie zahlen für den Server), n8n Cloud ab 20 €/Monat oder Make ab 9 $/Monat (jeweils bei jährlicher Abrechnung).",
                "Nur bei Voicebots: Minutenpreise der Voice-Plattform, z. B. Retell AI ab 0,07 $ pro Minute, plus KI-Modell und Telefonleitung.",
                "Nur bei WhatsApp: Ab 1. Oktober 2026 sind 1.000 Service-Nachrichten pro Monat und Business-Nummer kostenlos, danach gilt der Preis von Meta pro Nachricht.",
              ],
            },
          ],
        },
        {
          heading: "Ich habe diese Arbeit von Hand gemacht",
          blocks: [
            {
              type: "p",
              text: "Ich habe selbst im Support gearbeitet, Tickets bearbeitet und Reports von Hand erstellt. Daher weiß ich, was ein Supportteam ausbremst und bei welchen Anliegen Kunden weiterhin einen Menschen wollen.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Ersetzt ein Bot mein Supportteam?",
          a: "Nein. Er beantwortet die häufigen, wiederkehrenden Fragen und übergibt alles andere an Ihr Team. Wenn Sie erwarten, dass KI Ihr Team ersetzt, bin ich nicht der Richtige für Sie.",
        },
        {
          q: "Muss ich meinen Helpdesk wechseln?",
          a: "Nein. Die Automatisierung wird in dem Helpdesk gebaut, den Sie bereits nutzen, etwa Zendesk, Freshdesk oder Jira Service Management.",
        },
        {
          q: "Wie schneidet eine einmalige Entwicklung im Vergleich zu einem KI-Agenten mit Abrechnung pro Lösung ab?",
          a: "KI-Agenten von Helpdesks werden oft pro Lösung abgerechnet, sodass die Kosten mit Ihrem Volumen wachsen; eine Entwicklung wird einmal bezahlt, plus die oben genannten laufenden Kosten. Mein kostenloser Kostenrechner für KI-Support-Agenten vergleicht beides bei Ihrem Volumen.",
        },
        {
          q: "Was passiert nach dem Launch?",
          a: "30 Tage Support sind inklusive: Fällt etwas aus, behebe ich es. Sie erhalten eine Dokumentation, damit Ihr Team die Automatisierung warten kann; laufender Support ist verfügbar, aber optional.",
        },
      ],
    },
  },
};

export default de;
