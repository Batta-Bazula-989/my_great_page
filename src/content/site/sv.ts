// About page and service pages, Swedish. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const sv: SitePages = {
  about: {
    navLabel: "Om mig",
    title: "Om Roman Zakharenko, specialist på AI-automatisering",
    description:
      "Roman Zakharenko driver TascaLab ensam: han bygger och supportar lead-, CRM- och supportautomatisering till fast pris för små B2B-team, i verktygen de använder.",
    eyebrow: "Om mig",
    h1: "Om Roman Zakharenko",
    intro:
      "Jag heter Roman Zakharenko och är specialist på AI-automatisering. TascaLab är bara jag: jag avgränsar, bygger och supportar varje automatisering själv, till ett fast pris som vi kommer överens om innan arbetet börjar. Det mesta av mitt arbete är med B2B-säljteam, e-handel och fulfilmentverksamheter, där jag kopplar ihop de CRM-, helpdesk- och outreachverktyg de redan använder.",
    sections: [
      {
        heading: "Vad jag bygger",
        blocks: [
          { type: "p", text: "Jag automatiserar det repetitiva arbetet kring leads, CRM-poster och supportärenden för små B2B-team:" },
          {
            type: "ul",
            items: [
              "Leadautomatisering: leads från webbplatsbesökare, formulär och outreach-svar klassificeras av AI, poängsätts mot din ideala kundprofil och loggas i ditt CRM, med aviseringar till ditt team.",
              "CRM-integration: HubSpot eller Attio kopplat till verktyg för outreach, samtal och berikning, så att svar, samtal och transkriptioner hamnar på rätt affär.",
              "Supportautomatisering: chatt- och röstbottar, ärenderoutning och kategorisering samt automatiska rapporter, kopplade till Zendesk, Freshdesk eller Jira.",
            ],
          },
          { type: "p", text: "Allt körs i de verktyg du redan använder. Jag ber ingen att byta CRM eller helpdesk." },
        ],
      },
      {
        heading: "Min bakgrund",
        blocks: [
          {
            type: "p",
            text: "Jag har själv jobbat i support: jag hanterade ärenden och tog fram rapporter för hand, så jag vet vilka delar av ett teams dag som automatiseringen bör ta över och vilka som ska ligga kvar hos människor. Det präglar hur jag bygger. Automatiseringen tar hand om den repetitiva delen och lämnar över resten till ditt team; den ersätter inte teamet.",
          },
        ],
      },
      {
        heading: "Senaste projekt",
        blocks: [
          {
            type: "ul",
            items: [
              "Hantering av outreach-svar: AI klassificerar varje lemlist-svar och loggar det på rätt affär i HubSpot och Attio, med aviseringar i Slack, åt ett B2B-säljteam som tidigare förde in svaren för hand.",
              "Scoring av webbplatsbesökare: varje identifierat företag poängsätts mot kundens ideala kundprofil och loggas i HubSpot, med en veckosammanfattning rangordnad efter poäng.",
              "Migrering av automatiseringsplattform: när ett teams automatiseringsplattform meddelade att den skulle stängas ned flyttade jag fler än 20 arbetsflöden i produktion till n8n. Allt var igång före deadline.",
            ],
          },
        ],
      },
      {
        heading: "Verktyg jag arbetar med",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM och outreach: HubSpot, Attio, lemlist",
              "Helpdeskverktyg och teamchatt: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Automatiseringsplattformar: n8n (i egen drift eller i molnet) och Make",
              "AI: språkmodeller som Anthropics Claude för klassificering, poängsättning och svar; Retell AI för röstbottar",
              "Meddelandekanaler: WhatsApp, Telegram, Messenger och Instagram",
            ],
          },
        ],
      },
      {
        heading: "Så arbetar jag",
        blocks: [
          {
            type: "ul",
            items: [
              "Fast pris, betalas en gång. Vi kommer överens om priset efter den kostnadsfria Health Check, innan något arbete börjar. Inget löpande avtal.",
              "Dina konton, dina data. Som standard körs automatiseringen i dina egna konton för CRM, helpdesk, automatisering och AI, och du äger allt.",
              "Fullständig dokumentation och överlämning, så att ditt team kan underhålla det jag bygger. Ingen inlåsning.",
              "Raka svar. Om något inte är värt att automatisera säger jag det.",
              "30 dagars support efter lansering. Om något slutar fungera under den perioden fixar jag det.",
            ],
          },
        ],
      },
      {
        heading: "Så skriver jag guiderna",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "Artiklarna på den här webbplatsen är skrivna för de team jag bygger åt. Jag researchar och skriver utkasten med AI (Anthropics Claude) utifrån leverantörernas egen dokumentation, och jag läser och godkänner varje guide innan den publiceras. Varje uppgift om en leverantör, ett pris eller en regel anges med sin källa, som listas i slutet av artikeln, och varje artikel visar datumet då uppgifterna senast kontrollerades. Priser och gränser ändras, så jag kontrollerar dem på nytt och ändrar datumet först när jag har gjort det. Alla språkversioner utom den engelska, även den här, är översatta från engelska med AI, och varje översatt guide länkar till sitt engelska original.",
          },
        ],
      },
      {
        heading: "Omdömen som du kan kontrollera",
        blocks: [
          {
            type: "p",
            text: "Kunder som anlitade mig via Upwork lämnade omdömen där. Jag citerar dem ordagrant på startsidan och länkar till min Upwork-profil, så att du kan kontrollera dem själv.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Leadautomatisering",
      title: "AI-leadscoring och leadautomatisering för HubSpot och Attio",
      description:
        "Leadautomatisering till fast pris för små B2B-team: AI klassar, poängsätter och loggar leads från webben, formulär eller lemlist-svar i HubSpot eller Attio.",
      eyebrow: "Leadautomatisering",
      h1: "Leadautomatisering och AI-leadscoring för HubSpot och Attio",
      intro:
        "Jag bygger leadautomatisering som tar leads från en källa, till exempel webbplatsbesökare, ett formulär eller outreach-svar, låter AI klassificera och poängsätta varje lead mot din ideala kundprofil och loggar resultatet i HubSpot eller Attio med en avisering till ditt team. Paketet Lead Capture & Scoring är ett bygge till fast pris ({{price:leadScoring}}, betalas en gång) som levereras på 1–3 veckor.",
      sections: [
        {
          heading: "Vad som automatiseras",
          blocks: [
            {
              type: "ul",
              items: [
                "Nya leads från en källa: webbplatsbesökare som identifieras på företagsnivå, ett formulär eller svar på dina outreach-kampanjer.",
                "AI-klassificering, så att varje svar får samma typ av etikett: intresserad, inte nu, fel person.",
                "En fit-poäng mot din ideala kundprofil: bransch, företagsstorlek, land, roll eller de verktyg ett företag använder.",
                "Leadet, dess etikett och dess poäng skrivs till rätt post i HubSpot eller Attio.",
                "Aviseringar via e-post eller Slack, så att rätt person följer upp medan leadet är varmt.",
              ],
            },
          ],
        },
        {
          heading: "Hur fungerar AI-leadscoring?",
          blocks: [
            {
              type: "p",
              text: "En leadpoäng kombinerar fit-signaler, alltså vem leadet är jämfört med din ideala kundprofil, och engagemangssignaler, alltså vad leadet gör: svar, besök, bokade möten. HubSpot har ett eget verktyg för leadscoring i Marketing Hub eller Sales Hub Professional och Enterprise. Attio har inget särskilt verktyg för poängsättning, men ett number-attribut som fylls av ett arbetsflöde eller API:et, eller på vissa planer ett formula-attribut, kan hålla poängen.",
            },
            {
              type: "p",
              text: "När de signaler som betyder något finns utanför CRM:et, till exempel ett outreach-svar eller en berikningspost, räknar jag ut poängen i automatiseringen och skriver tillbaka den till CRM:et via API:et. En språkmodell läser svaret eller posten och sätter en etikett; reglerna för poängen är dina och skrivs ned före bygget.",
            },
          ],
        },
        {
          heading: "Det här behöver du innan vi börjar",
          blocks: [
            {
              type: "ul",
              items: [
                "Administratörsåtkomst till ditt CRM (HubSpot eller Attio) och till leadkällan, till exempel lemlist eller ditt formulärverktyg.",
                "Din ideala kundprofil med enkla ord: vilka du säljer till och vilka du inte säljer till.",
                "En plats för aviseringar: en Slack-kanal eller en e-postadress.",
                "Konton hos en AI-leverantör och en automatiseringsplattform (n8n eller Make) i ditt företags namn, så att du äger uppsättningen.",
              ],
            },
          ],
        },
        {
          heading: "Vad det kostar att driva",
          blocks: [
            {
              type: "p",
              text: "Bygget betalas en gång. Driftskostnaderna tas ut av verktygsleverantörerna, inte av mig: AI-användning, som din AI-leverantör fakturerar per token, och automatiseringsplattformen, antingen n8n i egen drift (gratis programvara; du betalar för servern), n8n Cloud från 20 EUR/månad eller Make från 9 USD/månad (båda faktureras årsvis). Rapporten från din Health Check uppskattar dem för din volym.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Behöver jag HubSpots betalda verktyg för leadscoring?",
          a: "Inte nödvändigtvis. HubSpots eget verktyg för leadscoring kräver Marketing Hub eller Sales Hub Professional eller Enterprise. En poäng som räknas ut utanför HubSpot kan i stället skrivas till en kontakt- eller företagsegenskap via API:et; i din Health Check kontrollerar vi vad din plan tillåter.",
        },
        {
          q: "Fungerar det här med Attio?",
          a: "Ja. Attio har inget särskilt verktyg för poängsättning, så poängen hamnar i ett number-attribut som skrivs av ett arbetsflöde eller via API:et. På planerna Pro, Enterprise och Ultra kan ett formula-attribut också räkna ihop poäng automatiskt.",
        },
        {
          q: "Vilka leadkällor kan du koppla in?",
          a: "En källa per Lead Capture & Scoring-paket, till exempel identifierade webbplatsbesökare, ett formulär eller svar på lemlist-kampanjer. Alla verktyg med ett API eller webhooks går nästan säkert att koppla in; jag bekräftar ditt i din Health Check.",
        },
        {
          q: "Vad händer med personuppgifterna i leads och svar?",
          a: "Som standard körs allt i dina egna konton för CRM, automatisering och AI, så uppgifterna stannar i system som du kontrollerar. Om jag driftar en del av automatiseringen tecknar vi ett personuppgiftsbiträdesavtal (artikel 28 i GDPR) innan några personuppgifter behandlas.",
        },
      ],
    },
    crm: {
      navLabel: "CRM-automatisering",
      title: "HubSpot- och Attio-integrationer och CRM-automatisering",
      description:
        "CRM-integration till fast pris för små B2B-team: HubSpot eller Attio kopplat till outreach-, samtals- och berikningsverktyg, med aktivitet loggad på rätt affär.",
      eyebrow: "CRM-integration & -automatisering",
      h1: "CRM-automatisering och integrationer för HubSpot och Attio",
      intro:
        "Jag kopplar ditt CRM, HubSpot eller Attio, till verktygen runt omkring: outreach, samtal och berikning. Svar, samtal och transkriptioner loggas automatiskt på rätt poster, med felhantering och aviseringar. Paketet CRM Integration kopplar ihop två verktyg för {{price:crmIntegration}}, som betalas en gång; större uppdrag, till exempel att flytta arbetsflöden mellan automatiseringsplattformar, avgränsas som Custom Automation.",
      sections: [
        {
          heading: "Vad som automatiseras",
          blocks: [
            {
              type: "ul",
              items: [
                "Outreach-svar, till exempel från lemlist, loggas på rätt kontakt och affär.",
                "Samtal och transkriptioner från ditt telefoniverktyg kopplas till den affär de hör till.",
                "Berikningsdata skrivs till företags- och kontaktposter.",
                "Affärsstadier och egenskaper uppdateras när något händer i ett annat verktyg.",
                "Migrering av arbetsflöden mellan automatiseringsplattformar, till exempel till n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot eller Attio: vad skiljer sig i bygget?",
          blocks: [
            {
              type: "p",
              text: "Båda CRM-systemen har ett API och webhooks, så mönstret är detsamma: en händelse i ett verktyg startar ett arbetsflöde som hittar rätt post och skriver till den. Detaljerna skiljer sig. Vilka arbetsflöden du kan använda i HubSpot beror på dina Hubs och deras utgåvor, medan Attio mäter sina arbetsflöden i credits. När logiken kräver mer än CRM:ets egna arbetsflöden klarar bygger jag integrationen i n8n eller Make.",
            },
          ],
        },
        {
          heading: "Varför integrationer går sönder, och hur jag bygger dem",
          blocks: [
            {
              type: "p",
              text: "De flesta trasiga integrationer slutar fungera i tysthet: en webhook slutar skicka, en token går ut eller en post kan inte matchas, och glappet märks ofta inte. Varje bygge innehåller felhantering och aviseringar, så att ett fel når en människa, plus tester av kantfall före lansering och dokumentation som ditt team kan följa.",
            },
          ],
        },
        {
          heading: "Vad det kostar att driva",
          blocks: [
            {
              type: "p",
              text: "Bygget betalas en gång. Driftskostnaderna kommer från din automatiseringsplattform: n8n i egen drift (gratis programvara; du betalar för servern), n8n Cloud från 20 EUR/månad eller Make från 9 USD/månad (båda faktureras årsvis). Det tillkommer inga AI-avgifter, om inte integrationen använder AI för att klassificera eller sammanfatta text.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Vilka verktyg kan du koppla till HubSpot eller Attio?",
          a: "Alla verktyg med ett API eller webhooks, vilket täcker de flesta verktyg för outreach, samtal och berikning. Ta med listan till din Health Check så bekräftar jag vart och ett.",
        },
        {
          q: "Måste jag byta CRM?",
          a: "Nej. Jag arbetar med det CRM du redan använder. Om du väljer mellan HubSpot och Attio är min jämförelse av deras arbetsflöden, gränser, API och webhooks ett bra ställe att börja.",
        },
        {
          q: "Kan du flytta våra arbetsflöden från Zapier eller Make till n8n?",
          a: "Ja. Migreringar avgränsas som Custom Automation ({{price:custom}}, fast pris), eftersom arbetet beror på hur många arbetsflöden du har. I ett nyligen genomfört projekt flyttade jag fler än 20 arbetsflöden i produktion till n8n innan den gamla plattformen stängdes ned.",
        },
        {
          q: "Vem äger integrationen när du är klar?",
          a: "Det gör du. Den körs i dina egna konton, med fullständig dokumentation och överlämning, och 30 dagars support efter lansering.",
        },
      ],
    },
    support: {
      navLabel: "Supportautomatisering",
      title: "Automatisering av kundtjänst: Zendesk, Freshdesk och Jira",
      description:
        "Automatisering av kundtjänst till fast pris: chatt- och röstbottar med AI, ärenderoutning och automatiska rapporter, kopplat till Zendesk, Freshdesk eller Jira.",
      eyebrow: "Supportautomatisering",
      h1: "Automatisering av kundtjänst för Zendesk, Freshdesk och Jira",
      intro:
        "Jag automatiserar den repetitiva delen av kundtjänsten: chatt- och röstbottar som besvarar vanliga frågor och samtal, ärenden som routas, taggas och prioriteras i samma stund som de kommer in, och rapporter som skickas enligt schema, allt kopplat till din helpdesk. Paketet Support Automation kostar {{price:supportAutomation}}, betalas en gång, beroende på vad det omfattar.",
      sections: [
        {
          heading: "Vad som automatiseras",
          blocks: [
            {
              type: "ul",
              items: [
                "Chattbottar på din webbplats, i WhatsApp, Telegram, Messenger eller Instagram som besvarar vanliga frågor, samlar in kunduppgifter och lämnar över resten till ditt team.",
                "Röstbottar som besvarar inkommande samtal, gör triage och lämnar över smidigt till ditt team.",
                "Ärenderoutning: AI sorterar varje nytt ärende efter ämne och brådska, sätter taggar och prioritet och tilldelar rätt grupp.",
                "Automatiska rapporter: de supportnyckeltal som ditt team tar fram för hand, skickade till e-post eller Slack enligt schema.",
              ],
            },
          ],
        },
        {
          heading: "Vad ska skötas av människor?",
          blocks: [
            {
              type: "p",
              text: "Automatiseringen tar den repetitiva delen; människor behåller resten. Komplexa, brådskande eller känsliga ärenden går till ditt team med de uppgifter som botten redan har samlat in, så att kunden inte behöver upprepa sig. Vi kommer överens om reglerna för överlämning innan något går live.",
            },
          ],
        },
        {
          heading: "Vilka helpdeskverktyg och kanaler?",
          blocks: [
            {
              type: "p",
              text: "Jag bygger i Zendesk, Freshdesk och Jira Service Management och kopplar in andra helpdeskverktyg som har ett API eller webhooks. Slack används för interna aviseringar och eskaleringar. Bottarna körs på din webbplats och i WhatsApp, Telegram, Messenger eller Instagram.",
            },
          ],
        },
        {
          heading: "Vad det kostar att driva",
          blocks: [
            {
              type: "ul",
              items: [
                "AI-användning, som din AI-leverantör fakturerar per token, t.ex. Claude Haiku 5.5 från 0,10 / 0,50 USD per miljon input-/output-tokens (Anthropics listpriser, oktober 2026).",
                "Automatiseringsplattform: n8n i egen drift (gratis programvara; du betalar för servern), n8n Cloud från 20 EUR/månad eller Make från 9 USD/månad (båda faktureras årsvis).",
                "Endast röstbottar: minutavgifter till röstplattformen, t.ex. Retell AI från 0,07 USD per minut, plus AI-modellen och telefonlinjen.",
                "Endast WhatsApp: från den 1 oktober 2026 är 1 000 servicemeddelanden per månad och företagstelefonnummer gratis, sedan gäller Metas pris per meddelande.",
              ],
            },
          ],
        },
        {
          heading: "Jag har gjort det här arbetet för hand",
          blocks: [
            {
              type: "p",
              text: "Jag har själv jobbat i support, hanterat ärenden och tagit fram rapporter för hand, så jag vet vad som bromsar ett supportteam och vilka delar kunderna fortfarande vill ha en människa till.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Kommer en bot att ersätta mitt supportteam?",
          a: "Nej. Den besvarar de vanliga, repetitiva frågorna och lämnar över allt annat till ditt team. Om du förväntar dig att AI ska ersätta ditt team är jag inte rätt person för uppdraget.",
        },
        {
          q: "Måste jag byta helpdesk?",
          a: "Nej. Automatiseringen byggs i den helpdesk du redan använder, till exempel Zendesk, Freshdesk eller Jira Service Management.",
        },
        {
          q: "Hur står sig ett bygge mot en AI-agent som tar betalt per lösning?",
          a: "AI-agenter i helpdeskverktyg faktureras ofta per lösning, så kostnaden växer med din volym; ett bygge betalas en gång, plus driftskostnaderna ovan. Min gratis kostnadskalkylator för AI-supportagenter jämför båda vid din volym.",
        },
        {
          q: "Vad händer efter lanseringen?",
          a: "30 dagars support ingår: om något slutar fungera fixar jag det. Du får dokumentation så att ditt team kan underhålla automatiseringen; löpande support finns, men är valfri.",
        },
      ],
    },
  },
};

export default sv;
