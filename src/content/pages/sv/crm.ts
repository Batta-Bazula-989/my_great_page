import type { TranslatedPage } from "../../types";

export const crmPages: TranslatedPage[] = [
  {
    key: "attio-workflows-automation",
    slug: "attio-workflows-automatisering",
    category: "crm",
    navLabel: "Attio workflows",
    primaryKeyword: "Attio workflows automatisering",
    title: "Attio workflows: triggers, block, credits och API:et",
    description:
      "Attio workflows förklarat: trigger- och åtgärdsblock, hur credits förbrukas, anropsgränser i REST API:et, webhook-signaturer och kopplingar till support.",
    h1: "Attio workflows: så fungerar CRM-automatisering i Attio",
    intro:
      "Attio automatiserar CRM-arbete med arbetsflöden (workflows). Ett arbetsflöde startar från ett triggerblock och kör en kedja av åtgärdsblock, till exempel att uppdatera en post, skapa en uppgift, skicka ett Slack-meddelande eller göra ett HTTP-anrop. Körningar av arbetsflöden förbrukar arbetsytans credits, och allt annat kopplas in via Attios REST API och webhooks.",
    keyFacts: [
      "Ett arbetsflöde i Attio byggs av ett triggerblock, som startar det, och åtgärdsblock, som utför arbetet.",
      "Triggers, logik och datauppslag är gratis. Block som skriver data, anropar externa system eller använder AI förbrukar arbetsytans credits, de flesta en credit per körning.",
      "Attios REST API tillåter 100 läsanrop och 25 skrivanrop per sekund. Över gränsen returneras HTTP 429 med en Retry-After-header.",
      "Attio signerar webhooks med en HMAC-SHA256 av begärans body, som skickas i headern Attio-Signature.",
    ],
    sections: [
      {
        heading: "Så byggs arbetsflöden i Attio",
        blocks: [
          {
            type: "p",
            text: "Du bygger ett arbetsflöde på en canvas. Triggerblocket avgör när det körs, och åtgärdsblocken efter det avgör vad som händer. Attios blockbibliotek delar in triggers i fyra typer:",
          },
          {
            type: "ul",
            items: [
              "Triggers för poster (record), till exempel 'Record created'.",
              "Triggers för listor (list), till exempel 'Record added to list'.",
              "Triggers för uppgifter (task), till exempel 'Task created'.",
              "Verktygstriggers (utility), till exempel 'Manual run', ett schema eller en inkommande webhook.",
            ],
          },
          {
            type: "p",
            text: "Attios hjälpcenter ger följande exempel på åtgärdsblock: uppdatera en post, skapa en uppgift, skicka ett Slack-meddelande, lägga till någon i en sekvens och göra ett HTTP-anrop. Blocket 'Execute code' kör din egen JavaScript-kod som ett steg, med en tidsgräns på 100 sekunder. Du kan också beskriva ett arbetsflöde med vanliga ord och låta Ask Attio bygga det. Appar som byggs med Attio SDK kan lägga till egna block, som då visas i blockväljaren bredvid de inbyggda.",
          },
          {
            type: "note",
            text: "Som standard kan ett arbetsflöde inte skriva till ett objekt. En administratör, eller en medlem med full åtkomst till objektet, måste först ge arbetsflödet åtkomst. Kontrollera det innan du testar ett arbetsflöde som uppdaterar poster.",
          },
        ],
      },
      {
        heading: "Så förbrukar arbetsflöden credits",
        blocks: [
          {
            type: "p",
            text: "Körningar av arbetsflöden drar från arbetsytans gemensamma credits, inte från licensernas credits (seat credits). Attios hjälpcenter beskriver hur de räknas i de nya arbetsflödena:",
          },
          {
            type: "ul",
            items: [
              "Triggers, logik och datauppslag är gratis. Credits förbrukas bara när ett block skriver data, skickar eller tar emot något externt eller använder AI.",
              "Skrivningar till poster, uppgifter, tillägg i sekvenser, HTTP-anrop och integrationsblock kostar 1 credit per körning. AI-block och 'Execute code' har varierande kostnad.",
              "Bara den väg som en körning tar debiteras. Om en körning misslyckas halvvägs förbrukar det misslyckade blocket och alla block efter det inga credits, men block som kördes före felet debiteras.",
              "Att bygga ett arbetsflöde med Ask Attio förbrukar licensernas credits (seat credits), inte arbetsytans gemensamma credits.",
            ],
          },
          {
            type: "p",
            text: "Per november 2026 ingår 250 credits för arbetsytan per månad i Attios Free, 1 500 i Plus och 10 000 i Pro. Planerna ändras, så kontrollera Attios prissida och uppskatta sedan förbrukningen som antalet block som förbrukar credits per körning gånger det antal körningar du räknar med per månad.",
          },
        ],
      },
      {
        heading: "Attios API och webhooks",
        blocks: [
          {
            type: "p",
            text: "För allt som ett arbetsflöde inte klarar på egen hand har Attio ett REST API och utgående webhooks. Så här beskriver utvecklardokumentationen dem.",
          },
          {
            type: "table",
            caption: "Attios REST API och webhooks (Attios utvecklardokumentation, kontrollerad i november 2026)",
            head: ["Område", "Vad Attio dokumenterar"],
            rows: [
              ["Anropsgränser", "100 anrop per sekund för läsningar och 25 per sekund för skrivningar. Över gränsen returneras HTTP 429 med en Retry-After-header."],
              ["Endpoints för listning", "List records och List entries har dessutom poängbaserade gränser, som räknas över ett fönster på 10 sekunder för alla appar och tokens tillsammans."],
              ["Autentisering", "En API-nyckel för en enskild arbetsyta, eller OAuth 2.0 för appar som används i flera arbetsytor. Tokens skickas som Bearer-tokens, och scopes anges per token."],
              ["Webhook-händelser", "Händelserna omfattar bland annat record.created, list-entry.created, note.created och task.created."],
              ["Webhook-signatur", "En HMAC-SHA256 av begärans råa body, skapad med webhookens hemlighet och hex-kodad, i headern Attio-Signature."],
              ["Omförsök", "Varje meddelande har en Idempotency-Key-header som förblir densamma när Attio skickar det på nytt."],
            ],
          },
          {
            type: "p",
            text: "För att kontrollera att en webhook kommer från Attio räknar du om HMAC-SHA256 av den råa bodyn med webhookens hemlighet och jämför med headern Attio-Signature. Attio skickar också samma värde som X-Attio-Signature för äldre middleware. Använd headern Idempotency-Key för att hoppa över meddelanden som du redan har behandlat, så att ett omförsök inte skapar en andra uppgift eller ett andra Slack-meddelande.",
          },
        ],
      },
      {
        heading: "Koppla Attio till dina supportverktyg",
        blocks: [
          {
            type: "p",
            text: "Attio har en Slack-app för aviseringar och en officiell Zapier-app. Zapier listar färdiga kopplingar mellan Attio och helpdesksystem som Zendesk och Intercom. För mer kontroll kopplar du en helpdesk till Attios API och webhooks via n8n eller Make. Här är ett vanligt mönster, beskrivet steg för steg. Det visar hur delarna hänger ihop. Det är ingen fallstudie från TascaLab.",
          },
          {
            type: "ol",
            items: [
              "Trigger: din helpdesk skickar en webhook till n8n eller Make när ett ärende skapas eller eskaleras.",
              "Slå upp: arbetsflödet hittar kundens företagspost i Attio via API:et och håller sig inom gränsen på 100 läsningar per sekund.",
              "Uppdatera: det skriver ärendets status eller kategori till ett attribut på posten, eller skapar en uppgift åt kontoansvarig.",
              "Reagera i Attio: ett arbetsflöde i Attio som utlöses av uppdateringen av posten skickar ett Slack-meddelande till kontoansvarig.",
              "Hantera fel: vänta och försök igen vid HTTP 429, och använd headern Idempotency-Key för att sortera bort dubbla webhook-leveranser.",
            ],
          },
        ],
      },
      {
        heading: "Så får du det byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab kopplar verktyg som Attio till de helpdesk- och chattverktyg du redan använder, via API:er, webhooks, n8n och Make, utan plattformsbyte. Projekt med Custom Automation kostar {{price:custom}}. De flesta upplägg tar 1 till 3 veckor, och varje projekt inkluderar grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt Health Check-samtal på 30 minuter.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Vad är Attio workflows?",
        a: "Attios automatiseringsverktyg. Ett arbetsflöde startar från ett triggerblock, till exempel att en post skapas eller en manuell körning, och kör sedan åtgärdsblock, till exempel att uppdatera en post, skapa en uppgift, skicka ett Slack-meddelande eller göra ett HTTP-anrop.",
      },
      {
        q: "Kostar arbetsflöden i Attio credits?",
        a: "Ja, för block som skriver data, anropar externa system eller använder AI. De flesta av dem kostar en credit per körning, medan triggers, logik och datauppslag är gratis. Per november 2026 ingår 250 credits för arbetsytan per månad i Free, 1 500 i Plus och 10 000 i Pro.",
      },
      {
        q: "Vilka anropsgränser har Attios API?",
        a: "100 anrop per sekund för läsningar och 25 per sekund för skrivningar. Över gränsen returnerar Attio HTTP 429 med en Retry-After-header. Endpoints för List records och List entries har dessutom poängbaserade gränser.",
      },
      {
        q: "Hur verifierar jag en webhook från Attio?",
        a: "Beräkna en HMAC-SHA256 av begärans råa body med webhookens hemlighet, hex-koda den och jämför med headern Attio-Signature.",
      },
    ],
    sources: [
      { label: "Attio Help — Overview of workflows", url: "https://attio.com/help/reference/automations/workflows/getting-started-with-workflows" },
      { label: "Attio Help — Workflows block library", url: "https://attio.com/help/reference/automations/workflows/workflows-block-library" },
      { label: "Attio Help — Create a workflow", url: "https://attio.com/help/reference/automations/workflows/create-a-workflow" },
      { label: "Attio Help — Manage workspace and seat credits", url: "https://attio.com/help/reference/workspace-settings-billing/manage-workspace-and-seat-credits" },
      { label: "Attio Help — Migrate your legacy workflows", url: "https://attio.com/help/reference/automations/workflows/migrate-your-legacy-workflows" },
      { label: "Attio Docs — Rate limiting", url: "https://docs.attio.com/rest-api/guides/rate-limiting" },
      { label: "Attio Docs — Authentication", url: "https://docs.attio.com/rest-api/guides/authentication" },
      { label: "Attio Docs — Webhooks", url: "https://docs.attio.com/rest-api/guides/webhooks" },
      { label: "Attio Docs — Workflow blocks (SDK)", url: "https://docs.attio.com/sdk/workflow-blocks/overview" },
      { label: "Attio Help — Communication apps (Slack)", url: "https://attio.com/help/reference/apps/communication-apps" },
      { label: "Attio Help — Zapier app", url: "https://attio.com/help/reference/apps/zapier-app" },
      { label: "Zapier — Attio and Zendesk integrations", url: "https://zapier.com/apps/attio/integrations/zendesk" },
    ],
    related: ["attio-vs-hubspot-automation", "n8n-vs-make-vs-zapier", "slack-support-automation"],
    updated: "2026-11-03",
  },
  {
    key: "attio-vs-hubspot-automation",
    slug: "attio-vs-hubspot-automatisering",
    category: "crm",
    navLabel: "Attio vs HubSpot automatisering",
    primaryKeyword: "Attio vs HubSpot automatisering",
    title: "Attio vs HubSpot automatisering: arbetsflöden, API, webhooks",
    description:
      "Attio vs HubSpot automatisering jämförd: vem som får arbetsflöden, gränser och credits, triggers, kod- och webhook-steg, API-anropsgränser och signaturkontroll.",
    h1: "Attio vs HubSpot automatisering: arbetsflöden, gränser, API och webhooks",
    intro:
      "Både Attio och HubSpot automatiserar CRM-arbete med visuella arbetsflöden, men de begränsar dem på olika sätt. HubSpot inkluderar arbetsflöden bara i Professional- och Enterprise-utgåvorna och sätter ett tak för hur många du kan skapa, medan Attio mäter körningar av arbetsflöden med arbetsytans credits. Deras API:er och webhooks skiljer sig också åt i anropsgränser och i hur du verifierar ett anrop.",
    keyFacts: [
      "Arbetsflöden i HubSpot kräver en Professional- eller Enterprise-prenumeration. Marketing, Sales eller Service Hub Professional tillåter upp till 300 arbetsflöden, och Enterprise upp till 1 000.",
      "Attio mäter arbetsflöden med arbetsytans credits. Triggers, logik och uppslag är gratis, och de flesta block som skriver data eller anropar externt förbrukar en credit per körning.",
      "Custom code-åtgärder i HubSpot måste bli klara inom 20 sekunder och kan använda upp till 128 MB minne. Attios block 'Execute code' har en tidsgräns på 100 sekunder.",
      "Attios API tillåter 100 läsningar och 25 skrivningar per sekund. Privata appar i HubSpot på Professional eller Enterprise får 190 anrop per 10 sekunder.",
      "HubSpot signerar webhooks med X-HubSpot-Signature-v3. Attio använder headern Attio-Signature.",
    ],
    sections: [
      {
        heading: "Jämförelse sida vid sida",
        blocks: [
          {
            type: "table",
            caption: "Attio vs HubSpot automatisering (leverantörernas dokumentation, kontrollerad i november 2026)",
            head: ["Fråga", "Attio", "HubSpot"],
            rows: [
              ["Hur användningen begränsas", "Arbetsytans credits. Triggers, logik och uppslag är gratis, och de flesta block som skriver eller anropar externt förbrukar en credit.", "Professional eller Enterprise krävs. Ett tak för antalet arbetsflöden per utgåva."],
              ["Triggers", "Triggers för poster, listor, uppgifter och verktyg (utility), bland annat ett schema, en webhook och en manuell körning", "Registreringstriggers (enrollment triggers) baserade på filter, händelser, schema och webhooks"],
              ["Anropa ett annat system och kod", "HTTP request-blocket, och blocket 'Execute code' för JavaScript. Appar kan lägga till egna block.", "Åtgärderna 'Send a webhook' och 'Custom code', i Data Hub Professional och Enterprise"],
              ["Slack", "Block för Slack-meddelanden, med Attios Slack-app", "Åtgärd för Slack-aviseringar, med Slack-integrationen installerad"],
              ["Anropsgräns för API", "100 läsningar och 25 skrivningar per sekund", "Privata appar: 100 per 10 sekunder på Free och Starter, 190 på Professional och Enterprise, plus en daglig gräns"],
              ["Webhook-signatur", "HMAC-SHA256 av bodyn, hex-kodad, i Attio-Signature", "HMAC-SHA256 av metod, URI, body och tidsstämpel, base64-kodad, i X-HubSpot-Signature-v3"],
            ],
          },
        ],
      },
      {
        heading: "Arbetsflöden i HubSpot: utgåvor och gränser",
        blocks: [
          {
            type: "p",
            text: "Enligt HubSpots FAQ om arbetsflöden krävs en Professional- eller Enterprise-prenumeration för att använda arbetsflöden. Hur många du kan skapa beror på utgåvan:",
          },
          {
            type: "ul",
            items: [
              "Marketing, Sales eller Service Hub Professional: upp till 300 arbetsflöden.",
              "Marketing, Sales eller Service Hub Enterprise: upp till 1 000 arbetsflöden.",
              "Med tillägget Brands: 100 arbetsflöden till.",
              "Med flera hubbar är det prenumerationen med högst gräns som avgör din gräns.",
            ],
          },
          {
            type: "p",
            text: "Bara anpassade arbetsflöden som byggs i arbetsflödesverktyget räknas mot gränsen. Enkla automatiseringar i verktyg som formulär gör det inte. Som standard registreras en post i ett arbetsflöde bara första gången den uppfyller registreringstriggarna. Du kan aktivera omregistrering (re-enrollment), men den kan inte använda AND-villkor och registrerar inte poster retroaktivt.",
          },
          {
            type: "p",
            text: "Två åtgärder är viktigast för integrationer: 'Send a webhook' och 'Custom code'. HubSpot listar båda för Data Hub Professional och Enterprise, hubben som tidigare hette Operations Hub. Custom code-åtgärder kör Node.js som standard, eller Python i beta, måste bli klara inom 20 sekunder och kan använda upp till 128 MB minne, så långa jobb hör hemma i ett externt verktyg som n8n.",
          },
        ],
      },
      {
        heading: "Arbetsflöden i Attio: mäts med credits",
        blocks: [
          {
            type: "p",
            text: "Attio mäter arbetsflöden efter användning. Körningar drar från arbetsytans gemensamma credits. Triggers, logik och datauppslag är gratis, och block som skriver data, anropar externa system eller använder AI förbrukar credits, de flesta en per körning. Per november 2026 ingår 250 credits för arbetsytan per månad i Free, 1 500 i Plus och 10 000 i Pro.",
          },
          {
            type: "p",
            text: "För att nå ett annat system från ett arbetsflöde i Attio använder du HTTP request-blocket. Blocket 'Execute code' kör din egen JavaScript-kod med en tidsgräns på 100 sekunder och en varierande kostnad i credits, och appar som byggs med Attio SDK kan lägga till egna block i arbetsflöden.",
          },
        ],
      },
      {
        heading: "API:er och webhooks för integrationer",
        blocks: [
          {
            type: "p",
            text: "HubSpot begränsar privata appar per 10 sekunder och per dag. Konton på Free och Starter får 100 anrop per 10 sekunder och 250 000 per dag. Professional får 190 per 10 sekunder och 625 000 per dag, och Enterprise får 190 per 10 sekunder och 1 000 000 per dag. Gränsen per 10 sekunder gäller för varje app, och den dagliga gränsen delas av alla appar i kontot. Över gränsen returnerar HubSpot HTTP 429, och HubSpots riktlinjer ber att felsvaren håller sig under 5 % av dina dagliga anrop.",
          },
          {
            type: "p",
            text: "Attio räknar per sekund: 100 läsningar och 25 skrivningar, med HTTP 429 och en Retry-After-header när du går över. Dess endpoints List records och List entries har dessutom poängbaserade gränser, som räknas över ett fönster på 10 sekunder.",
          },
          {
            type: "p",
            text: "Båda signerar sina webhooks, men på olika sätt. HubSpots v3-signatur kommer i X-HubSpot-Signature-v3 tillsammans med X-HubSpot-Request-Timestamp. Den är en HMAC-SHA256, base64-kodad och skapad med appens client secret, över metod, URI, body och tidsstämpel, och HubSpot säger att du ska avvisa anrop vars tidsstämpel är mer än 5 minuter gammal. Attios header Attio-Signature är en hex-kodad HMAC-SHA256 av den råa bodyn, skapad med webhookens hemlighet. Attio skickar också en Idempotency-Key-header som förblir densamma vid omförsök.",
          },
        ],
      },
      {
        heading: "Vad som passar ditt sälj- eller supportteam",
        blocks: [
          {
            type: "ul",
            items: [
              "Om ditt säljteam loggar outreach-svar och samtal tar båda emot dem via API:et: HubSpot som anteckningar, e-post eller kommunikationer kopplade till kontakten och affären, Attio som anteckningar på affärens eller personens post.",
              "Om ditt supportteam redan arbetar i HubSpots helpdesk finns ärenden, SLA:er och arbetsflöden för ärenden i samma konto som CRM:et, och arbetsflöden ingår från Professional.",
              "Om du använder Attio som CRM och en separat helpdesk kopplar du ihop dem via API:erna och webhooks med n8n, Make eller Zapier, som har en officiell Attio-app.",
              "Om dina automatiseringar anropar andra system, budgetera för Data Hub Professional i HubSpot, eller planera utifrån blocken HTTP request och 'Execute code' i Attio.",
              "Om volymerna är höga, jämför API-gränserna ovan med din högsta ärendevolym innan du bestämmer var logiken ska köras.",
            ],
          },
        ],
      },
      {
        heading: "Så får du det byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab bygger automatiseringar ovanpå det CRM och den helpdesk du redan använder, med API:er, webhooks, n8n och Make, så att du inte behöver byta plattform. Projekt med Custom Automation kostar {{price:custom}}. De flesta upplägg tar 1 till 3 veckor, och varje projekt inkluderar grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt Health Check-samtal på 30 minuter.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Ingår arbetsflöden i alla HubSpots planer?",
        a: "Nej. Enligt HubSpots FAQ om arbetsflöden krävs en Professional- eller Enterprise-prenumeration. Marketing, Sales eller Service Hub Professional tillåter upp till 300 arbetsflöden, och Enterprise upp till 1 000.",
      },
      {
        q: "Hur begränsar Attio arbetsflöden?",
        a: "Med arbetsytans credits. Triggers, logik och uppslag är gratis, och de flesta block som skriver data eller anropar externa system förbrukar en credit per körning. AI- och kodblock varierar. Hur många credits som ingår beror på din plan.",
      },
      {
        q: "Kan jag köra egen kod i arbetsflöden i HubSpot eller Attio?",
        a: "HubSpot har åtgärden 'Custom code' i Data Hub Professional och Enterprise, som kör Node.js, eller Python i beta, inom 20 sekunder och 128 MB minne. Attio har blocket 'Execute code', som kör JavaScript med en tidsgräns på 100 sekunder, och appar som byggs med dess SDK kan lägga till egna block.",
      },
      {
        q: "Hur verifierar jag webhooks från HubSpot och Attio?",
        a: "För HubSpot räknar du om HMAC-SHA256 av metod, URI, body och tidsstämpel med din client secret och jämför med X-HubSpot-Signature-v3. För Attio jämför du en HMAC-SHA256 av den råa bodyn, skapad med webhookens hemlighet, med headern Attio-Signature.",
      },
    ],
    sources: [
      { label: "HubSpot Knowledge Base — Workflows FAQ", url: "https://knowledge.hubspot.com/workflows/workflows-faq" },
      { label: "HubSpot Knowledge Base — Set your workflow enrollment triggers", url: "https://knowledge.hubspot.com/workflows/set-your-workflow-enrollment-triggers" },
      { label: "HubSpot Knowledge Base — Add re-enrollment triggers to a workflow", url: "https://knowledge.hubspot.com/workflows/add-re-enrollment-triggers-to-a-workflow" },
      { label: "HubSpot Knowledge Base — Choose your workflow actions", url: "https://knowledge.hubspot.com/workflows/choose-your-workflow-actions" },
      { label: "HubSpot Developers — Custom code actions", url: "https://developers.hubspot.com/docs/api-reference/latest/automation/workflow-actions/custom-code-actions" },
      { label: "HubSpot Developers — API usage guidelines and limits", url: "https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines" },
      { label: "HubSpot Developers — Validating requests", url: "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/request-validation" },
      { label: "HubSpot — Fall 2025 Spotlight", url: "https://www.hubspot.com/company-news/fall-2025-spotlight" },
      { label: "Attio Help — Workflows block library", url: "https://attio.com/help/reference/automations/workflows/workflows-block-library" },
      { label: "Attio Help — Manage workspace and seat credits", url: "https://attio.com/help/reference/workspace-settings-billing/manage-workspace-and-seat-credits" },
      { label: "Attio Help — Migrate your legacy workflows", url: "https://attio.com/help/reference/automations/workflows/migrate-your-legacy-workflows" },
      { label: "Attio Docs — Rate limiting", url: "https://docs.attio.com/rest-api/guides/rate-limiting" },
      { label: "Attio Docs — Webhooks", url: "https://docs.attio.com/rest-api/guides/webhooks" },
      { label: "Attio Help — Zapier app", url: "https://attio.com/help/reference/apps/zapier-app" },
      { label: "HubSpot Developers — Notes", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/activities/notes/guide" },
      { label: "HubSpot Developers — Communications", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/communications/guide" },
      { label: "Attio Docs — Create a note", url: "https://docs.attio.com/rest-api/endpoint-reference/notes/create-a-note" },
    ],
    related: ["attio-workflows-automation", "hubspot-service-hub-automation", "n8n-vs-make-vs-zapier"],
    updated: "2026-11-03",
  },
  {
    key: "hubspot-zendesk-integration",
    slug: "hubspot-zendesk-integration",
    category: "crm",
    navLabel: "HubSpot Zendesk-integration",
    primaryKeyword: "HubSpot Zendesk-integration",
    title: "HubSpot Zendesk-integration: vad som synkas och dina val",
    description:
      "HubSpot Zendesk-integration: vad gratisappen Zendesk for HubSpot synkar och inte, action flows, appar för tvåvägssynk och egna lösningar med båda API:erna.",
    h1: "HubSpot Zendesk-integration: vad som synkas, vad som inte gör det och dina alternativ",
    intro:
      "Zendesks egen HubSpot-integration är gratis och snabb att koppla in, men den skickar bara ärendehändelser åt ett håll, från Zendesk till en kontakts tidslinje i HubSpot. Om du behöver mer kan action flows i Zendesk skapa och uppdatera poster i HubSpot, appar på Marketplace erbjuder tvåvägssynk, och en egen lösning med webhooks och båda API:erna kan flytta exakt den data du väljer.",
    keyFacts: [
      "Integrationen Zendesk Support for HubSpot är enkelriktad: ärendeinformation flödar från Zendesk till HubSpot.",
      "Den skapar tre triggers i Zendesk, för nya ärenden, lösta ärenden och CSAT-betyg, plus en webhook som heter HubSpot Integration.",
      "Ärenden visas bara på kontaktens tidslinje i HubSpot, inte på företag eller affärer (deals), och bara användarens mejladress synkas.",
      "Action flows i Zendesk har HubSpot-åtgärder som skapar, uppdaterar och slår upp kontakter, företag, affärer och ärenden.",
      "Zendesk slutade utfärda nya API-tokens den 27 oktober 2026, så egna lösningar bör använda OAuth.",
    ],
    sections: [
      {
        heading: "Fyra sätt att koppla ihop HubSpot och Zendesk",
        blocks: [
          {
            type: "table",
            caption: "Alternativ för att integrera HubSpot och Zendesk (leverantörernas dokumentation och listningar, kontrollerad i november 2026)",
            head: ["Alternativ", "Riktning", "Vad som flyttas"],
            rows: [
              ["Zendesk Support for HubSpot", "Bara från Zendesk till HubSpot", "Händelser för nya ärenden, lösta ärenden och CSAT-betyg, som skickas till kontaktens tidslinje"],
              ["Action flows i Zendesk med HubSpot-åtgärder", "Från Zendesk till HubSpot, steg för steg", "Skapar, uppdaterar och slår upp kontakter, företag, affärer och ärenden"],
              ["Appar på Marketplace", "Beror på appen, vissa är tvåvägs", "Det som appen stöder, till exempel kontakter eller affärer"],
              ["Egen lösning med webhooks och båda API:erna", "Åt båda hållen", "Exakt de fält och händelser du väljer"],
            ],
          },
          {
            type: "p",
            text: "Börja med frågan som ditt team försöker besvara. Om säljare och kontoansvariga bara behöver se en kontakts supporthistorik i HubSpot kan den kostnadsfria integrationen räcka. Om ärenden behöver ändra data i HubSpot, till exempel en företagsegenskap eller ett affärsstadium (deal stage), behöver du action flows, en app eller en egen lösning.",
          },
        ],
      },
      {
        heading: "Så ställer du in den kostnadsfria integrationen Zendesk Support for HubSpot",
        blocks: [
          {
            type: "ol",
            items: [
              "Öppna integrationens installationssida och ange din Zendesk-subdomän.",
              "Godkänn anslutningen i både Zendesk och HubSpot.",
              "Zendesk skapar tre triggers, för nya ärenden, lösta ärenden och CSAT-betyg, och en webhook som heter HubSpot Integration.",
              "Redigera villkoren i de triggarna om du bara vill att vissa ärenden ska nå HubSpot.",
            ],
          },
          {
            type: "p",
            text: "Zendesk dokumenterar några begränsningar. Integrationen är enkelriktad, från Zendesk till HubSpot. Bara användarens mejladress synkas, inte för- eller efternamnet. Ärenden visas bara på kontaktens tidslinje, inte på företags- eller affärsposter. Du kan ändra vilka ärenden som skickas genom att redigera villkoren i triggarna, men du kan inte ändra JSON-payloaden. För att stänga av integrationen inaktiverar du de tre triggarna.",
          },
          {
            type: "note",
            text: "Testa inte webhooken HubSpot Integration från Admin Center. Zendesk varnar för att det kan skicka ogiltig JSON och koppla från integrationen. Testa i stället genom att skapa eller lösa ett riktigt testärende.",
          },
        ],
      },
      {
        heading: "Action flows i Zendesk med HubSpot-åtgärder",
        blocks: [
          {
            type: "p",
            text: "Action flows är Zendesks verktyg för att bygga automatiseringar i flera steg som når externa system. HubSpot-kopplingen (connector) lägger till de här åtgärderna:",
          },
          {
            type: "ul",
            items: [
              "Skapa och uppdatera kontakter, företag, affärer och ärenden i HubSpot.",
              "Slå upp kontakter, företag, affärer och ärenden, och slå upp användare.",
              "Slå upp en kontakt via Contact ID eller mejladress. Om du anger båda har Contact ID företräde.",
              "Anslut med OAuth 2.0 från 'External actions' i stegets sidopanel. Zendesk rekommenderar ett dedikerat tjänstekonto och förnyar tokens automatiskt.",
            ],
          },
          {
            type: "p",
            text: "Action flows förbrukar action credits. Zendesk anger 100 000 åtgärder per månad för Suite Professional och 225 000 för Suite Enterprise, skickar ett mejl vid 80 % och 100 % av tilldelningen och säljer fler i enheter om 100 000. Administratörer kan se förbrukningen i Admin Center under Account, sedan Usage och sedan Summary. Tilldelningar och vilka planer som har funktionen ändras, så kontrollera dem i ditt eget konto innan du bygger på action flows.",
          },
        ],
      },
      {
        heading: "Appar för tvåvägssynk",
        blocks: [
          {
            type: "p",
            text: "Zendesk Marketplace listar appen Data sync by HubSpot, som den beskriver som en dubbelriktad synk i realtid mellan HubSpot och Zendesk. För att installera den krävs en Super Admin i HubSpot eller en användare med behörighet för App Marketplace, som anger Zendesk-subdomänen, godkänner anslutningen och väljer vad som ska synkas. Tredjepartsappar som HubSpot CRM Connect lägger till egna funktioner. Listningar på Marketplace är marknadsföringssidor, så kontrollera på appens inställningsskärm vilka poster och fält den faktiskt synkar innan du förlitar dig på den.",
          },
          {
            type: "p",
            text: "HubSpots dokumentation om datasynk förklarar hur tvåvägssynkar matchar poster: som standard matchas kontakter via mejladress och företag via namn eller domän, och bara kontakter med en giltig mejladress synkas. Rensa bort dubbletter av kontakter och saknade mejladresser innan du aktiverar en tvåvägssynk, annars kopierar synken röran till båda verktygen.",
          },
        ],
      },
      {
        heading: "Egna lösningar med webhooks och båda API:erna",
        blocks: [
          {
            type: "p",
            text: "En egen lösning ger dig full kontroll, till exempel att visa öppna ärenden på företagsposter i HubSpot, vilket den kostnadsfria integrationen inte klarar. Här är ett vanligt mönster, beskrivet steg för steg. Det är ingen fallstudie från TascaLab.",
          },
          {
            type: "ol",
            items: [
              "Trigger: en trigger i Zendesk med åtgärden Notify by > Active webhook skickar ärende-ID:t och beställarens mejladress till n8n eller Make när ett ärende skapas eller byter status.",
              "Verifiera: arbetsflödet kontrollerar headern X-Zendesk-Webhook-Signature, så att bara äkta anrop från Zendesk behandlas.",
              "Slå upp: det hittar kontakten i HubSpot via mejladressen genom CRM-API:et, och sedan det företag som kontakten är associerad med.",
              "Uppdatera: det skriver antalet ärenden eller den senaste statusen till en företagsegenskap, som listor, rapporter och arbetsflöden i HubSpot kan använda.",
              "Hantera fel: det väntar och försöker igen vid HTTP 429, eftersom både Zendesk och HubSpot begränsar API-anrop.",
            ],
          },
          {
            type: "p",
            text: "För den andra riktningen kan ett arbetsflöde i HubSpot anropa din endpoint med åtgärden 'Send a webhook', som HubSpot listar för Data Hub Professional och Enterprise och som bara accepterar HTTPS-URL:er. På Zendesk-sidan använder du OAuth i stället för API-tokens. Zendesk slutade låta befintliga konton skapa nya API-tokens den 27 oktober 2026, och alla API-tokens slutar fungera den 30 april 2027. OAuth-klienter som skapats den 30 april 2026 eller senare får åtkomsttokens som som standard går ut efter 30 minuter, så integrationen behöver hantera refresh tokens.",
          },
        ],
      },
      {
        heading: "Så får du det byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab kopplar ihop Zendesk och HubSpot via API:er, webhooks, n8n och Make, ovanpå de verktyg du redan använder. Projekt med Custom Automation kostar {{price:custom}}. De flesta upplägg tar 1 till 3 veckor, och varje projekt inkluderar grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt Health Check-samtal på 30 minuter.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Är HubSpot Zendesk-integrationen tvåvägs?",
        a: "Inte den kostnadsfria integrationen Zendesk Support for HubSpot. Den är enkelriktad och skickar ärendeinformation från Zendesk till kontaktens tidslinje i HubSpot. För tvåvägssynk använder du en app från Marketplace, till exempel Data sync by HubSpot, eller en egen lösning.",
      },
      {
        q: "Kan jag se Zendesk-ärenden på företag eller affärer i HubSpot?",
        a: "Inte med den kostnadsfria integrationen, som bara visar ärenden på kontaktens tidslinje. Det går med en egen lösning som skriver ärendedata till egenskaper på företag eller affärer via HubSpots API.",
      },
      {
        q: "Varför kopplades min HubSpot-integration från när jag testade dess webhook?",
        a: "Zendesk varnar för att test av webhooken HubSpot Integration från Admin Center kan skicka ogiltig JSON och koppla från integrationen. Testa med ett riktigt ärende i stället.",
      },
      {
        q: "Kan jag fortfarande använda en API-token från Zendesk för en HubSpot-integration?",
        a: "Bara en som du redan har. Zendesk slutade utfärda nya API-tokens den 27 oktober 2026, inaktiverar tokens som inte används på 30 dagar och stänger av alla API-tokens den 30 april 2027. Använd OAuth för nya integrationer.",
      },
    ],
    sources: [
      { label: "Zendesk Help — Setting up the Zendesk Support for HubSpot integration", url: "https://support.zendesk.com/hc/en-us/articles/4408884090650-Setting-up-the-Zendesk-Support-for-HubSpot-integration" },
      { label: "Zendesk Help — Using HubSpot actions in action flows", url: "https://support.zendesk.com/hc/en-us/articles/10917655354138-Using-HubSpot-actions-in-action-flows" },
      { label: "Zendesk Help — Monitoring the usage of action credits and action flow activity", url: "https://support.zendesk.com/hc/en-us/articles/10149993578522-Monitoring-the-usage-of-action-credits-and-action-flow-activity" },
      { label: "Zendesk Marketplace — Data sync by HubSpot", url: "https://www.zendesk.com/marketplace/apps/support/431348/data-sync-by-hubspot/" },
      { label: "Zendesk Marketplace — HubSpot CRM Connect", url: "https://www.zendesk.com/marketplace/apps/support/959977/hubspot-crm-connect/" },
      { label: "HubSpot Knowledge Base — Connect and use HubSpot data sync", url: "https://knowledge.hubspot.com/integrations/connect-and-use-hubspot-data-sync" },
      { label: "Zendesk Help — Creating webhooks to interact with third-party systems", url: "https://support.zendesk.com/hc/en-us/articles/4408839108378-Creating-webhooks-to-interact-with-third-party-systems" },
      { label: "Zendesk Developer Docs — Verifying webhook authenticity", url: "https://developer.zendesk.com/documentation/webhooks/verifying/" },
      { label: "HubSpot Knowledge Base — Use webhooks with HubSpot workflows", url: "https://knowledge.hubspot.com/workflows/how-do-i-use-webhooks-with-hubspot-workflows" },
      { label: "HubSpot Knowledge Base — Choose your workflow actions", url: "https://knowledge.hubspot.com/workflows/choose-your-workflow-actions" },
      { label: "Zendesk Help — Announcing the removal of API tokens as an authentication method for API requests", url: "https://support.zendesk.com/hc/en-us/articles/10851263566234-Announcing-the-removal-of-API-tokens-as-an-authentication-method-for-API-requests" },
      { label: "Zendesk Developer Docs — Working with OAuth refresh tokens", url: "https://developer.zendesk.com/documentation/api-basics/authentication/refresh-token/" },
    ],
    related: ["hubspot-service-hub-automation", "zendesk-automation", "n8n-zendesk-integration"],
    updated: "2026-11-03",
  },
  {
    key: "ai-lead-scoring",
    slug: "ai-leadscoring",
    category: "crm",
    navLabel: "AI-leadscoring",
    primaryKeyword: "AI leadscoring",
    title: "AI-leadscoring: ICP-fit, HubSpot och Attio",
    description:
      "AI-leadscoring förklarad: poängsätt leads mot din ideala kundprofil, HubSpots verktyg för leadscoring och dess gränser, och skriv poäng till Attio via API.",
    h1: "AI-leadscoring: så fungerar poängsättning mot din ICP",
    intro:
      "Leadscoring gör råa leads till en rankad lista genom att ge varje lead poäng för hur väl det matchar din ideala kundprofil (ICP) och hur det beter sig. AI kommer in på två sätt: inbyggd poängsättning i plattformen, som HubSpots AI-byggda leadpoäng, och extern klassificering, där en modell läser ett svar eller en berikningspost, räknar ut en fit-poäng och skriver tillbaka den till ditt CRM via API:et.",
    keyFacts: [
      "HubSpots verktyg för leadscoring kräver Marketing Hub eller Sales Hub Professional eller Enterprise; AI-byggda kontaktpoäng kräver Marketing Hub Enterprise.",
      "HubSpots AI-leadpoäng kräver ett urval på minst 50 kontakter — 25 konverterade och 25 icke-konverterade — innan en poäng kan genereras.",
      "Attio har inget särskilt verktyg för poängsättning: på Pro, Enterprise och Ultra kan ett formula-attribut räkna ihop poäng automatiskt; på andra planer fyller ett arbetsflöde eller API:et ett number-attribut.",
      "Attios number-attribut lagrar flyttal med upp till fyra decimaler — gott och väl nog för en fit-poäng på 0–100.",
      "En extern poäng skrivs till HubSpot med en PATCH till /crm/v3/objects/contacts/{contactId}, och till Attio med en PATCH till /v2/objects/{object}/records/{record_id}.",
    ],
    sections: [
      {
        heading: "Vad är AI-leadscoring?",
        blocks: [
          {
            type: "p",
            text: "AI-leadscoring använder en modell, i stället för en poängtabell som skrivits för hand, för att bedöma varje lead: antingen en maskininlärningspoäng i ett CRM som tränats på dina tidigare konverteringar, eller en språkmodell som läser ett svar eller en berikningspost och bedömer hur väl leadet passar din ideala kundprofil. Poängmodeller kombinerar oftast två slags signaler. Engagemangssignaler mäter vad ett lead gör: öppningar, klick, svar, sidbesök, bokade möten. Fit-signaler mäter vem ett lead är, jämfört med din ideala kundprofil: bransch, företagsstorlek, land, roll, verktyg som används. En fit-poäng svarar på \"borde vi vilja ha det här leadet?\", en engagemangspoäng svarar på \"vill det här leadet ha oss?\".",
          },
          {
            type: "p",
            text: "AI dyker upp på två ställen. CRM-system levererar inbyggda maskininlärningspoäng som lär sig av dina historiska konverteringar, som HubSpots AI-byggda leadpoäng. Och team kör sin egen klassificering utanför CRM:et: en språkmodell läser ett outreach-svar eller en berikningspost, etiketterar det (intresserad, inte nu, fel person) eller betygsätter ICP-fit, och resultatet skrivs in i ett CRM-fält via API:et. Det andra mönstret fungerar med vilket CRM som helst som har ett API, och det är det den här sidan fokuserar på.",
          },
        ],
      },
      {
        heading: "Leadscoring i HubSpot",
        blocks: [
          {
            type: "p",
            text: "HubSpots nuvarande poängsättning bor i verktyget för leadscoring. Det ingår i Marketing Hub eller Sales Hub Professional eller Enterprise. Marketing Hub poängsätter kontakter, båda hubbarna poängsätter företag, och Sales Hub poängsätter affärer. Du kan bygga engagemangspoäng, fit-poäng baserade på egenskapsvärden och kombinerade poäng, var och en av grupper med viktade kriterier med plus- och minuspoäng.",
          },
          {
            type: "ul",
            items: [
              "Standardmaximum för en poäng är 100 poäng; poänggränsen kan sättas till ±100, ±200, ±300, ±400, ±500, ±1 000 eller ±10 000.",
              "Poängförfall kan minska engagemangspoäng över tid, med intervall på var 1, 3, 6 eller 12 månader, där varje månad räknas som 30 dagar.",
              "Trösklar delar en poäng i banden High, Medium och Low; kombinerade poäng använder en A1–C3-matris av fit och engagemang.",
              "AI-byggda kontaktpoäng (Marketing Hub Enterprise) lär sig av kontakter som flyttats mellan två livscykelstadier och kräver minst 50 kontakter — 25 konverterade och 25 icke-konverterade.",
            ],
          },
          {
            type: "note",
            text: "Verktyget skapar sina egna poängegenskaper, och de är knutna till poängen: raderar du poängen försvinner egenskaperna med den, och de kan inte redigeras utifrån. En externt beräknad AI-poäng hör därför hemma i en egen number-egenskap som du skapar själv, inte i en verktygsstyrd poängegenskap.",
          },
        ],
      },
      {
        heading: "Poängsättning i Attio",
        blocks: [
          {
            type: "p",
            text: "Attio har ett annat upplägg: det finns inget särskilt verktyg för poängsättning och ingen poängfälttyp. På planerna Pro, Enterprise och Ultra kan ett formula-attribut räkna ut en poängsumma utifrån postens egna fält med if()-villkor; en formel som returnerar ett tal blir ett number-attribut, räknas om automatiskt när fälten den använder ändras och förbrukar inga av arbetsytans credits. Annars är en poäng bara ett attribut som du fyller: Attios egen arbetsflödesmall MQL Scoring poängsätter leads med arbetsflödesblock, och plattformssidan för automatiseringar listar en \"Scoring Agent\" bland AI-agenterna som kör inuti arbetsflöden — ett agentsteg med instruktioner, inte en separat poängsättningsprodukt. Tre attributtyper passar en poäng som du fyller själv:",
          },
          {
            type: "ul",
            items: [
              "Ett number-attribut lagrar flyttal med upp till fyra decimaler och kan filtreras med jämförelser som större-än-eller-lika — ett naturligt hem för en fit-poäng på 0–100.",
              "Ett select-attribut rymmer fördefinierade alternativ, bra för band som A, B och C. Att skriva ett värde vars alternativ inte finns ger ett fel i stället för att skapa alternativet.",
              "Ett rating-attribut är ett numeriskt värde från 0 till 5, visat som stjärnor.",
            ],
          },
          {
            type: "p",
            text: "Arbetsflöden ingår i alla Attio-planer. Ett arbetsflöde kan starta från en poständring, ett schema eller triggern \"Webhook received\", så en extern poängsättare kan starta ett direkt; ett \"Custom agent\"-block kan köra ett AI-steg med strukturerad output, följt av ett uppdatera-post-block som sparar den. Utgående webhooks signeras med en HMAC-SHA256 av bodyn i headern Attio-Signature, så din poängsättare kan också reagera säkert på Attio-händelser.",
          },
        ],
      },
      {
        heading: "Skriva en extern AI-poäng till ditt CRM",
        blocks: [
          {
            type: "table",
            caption: "Skriva en poäng via API:et (leverantörsdokumentation, kontrollerad november 2026)",
            head: ["Steg", "HubSpot", "Attio"],
            rows: [
              [
                "Skapa fältet",
                "POST /crm/v3/properties/{objectType} med groupName, name, label, type \"number\", fieldType \"number\"",
                "Skapa ett number- eller select-attribut på objektet i arbetsytans inställningar eller via attribut-API:et",
              ],
              [
                "Skriv en post",
                "PATCH /crm/v3/objects/contacts/{contactId} med {\"properties\": {...}}; en e-postadress kan användas med idProperty=email",
                "PATCH /v2/objects/{object}/records/{record_id} med attributets slug i bodyn",
              ],
              [
                "Skriv i bulk",
                "POST /crm/v3/objects/contacts/batch/update, eller batch/upsert för skapa-eller-uppdatera",
                "Ett anrop per post, inom API:ets anropsgränser",
              ],
              [
                "Autentisering",
                "Private app-åtkomsttoken som Bearer-token",
                "Arbetsytans API-nyckel eller OAuth 2.0, som Bearer-token; att uppdatera poster kräver scopen record_permission:read-write och object_configuration:read",
              ],
            ],
          },
          {
            type: "p",
            text: "En typisk pipeline, beskriven som steg — den visar hur delarna hänger ihop, inte en TascaLab-fallstudie:",
          },
          {
            type: "ol",
            items: [
              "Samla in: ett nytt lead kommer från ett formulär, ett outreach-svar eller ett verktyg för besöksidentifiering.",
              "Klassificera: en AI-modell etiketterar svaret eller leadet (intresserad, inte intresserad, fel person, utanför marknaden).",
              "Poängsätt: leadets firmografi jämförs med din ICP och en fit-poäng räknas ut.",
              "Skriv: poängen landar i en egen number-egenskap i HubSpot eller ett number-attribut i Attio, via endpointerna ovan.",
              "Larma: ett CRM-arbetsflöde eller ett Slack-meddelande säger till ägaren när ett lead passerar tröskeln.",
            ],
          },
        ],
      },
      {
        heading: "Varifrån svaren kommer: lemlist",
        blocks: [
          {
            type: "p",
            text: "Outreach-svar är en av de starkaste poängsignalerna, och lemlist exponerar dem på två sätt. Webhooks skickar POST-anrop i realtid för händelser som emailsReplied, linkedinReplied och whatsappReplied, plus lead-tillstånd som interested och notInterested; en arbetsyta rymmer upp till 200 webhooks, och varje mål-URL måste vara unik — registrera en URL utan händelsetyp för att ta emot alla händelser och filtrera på din sida. Activities-API:et (GET /activities) hämtar samma historik filtrerad på typ, kampanj och datum, för pollning i stället för pushar. Autentiseringen är HTTP Basic med tomt användarnamn och API-nyckeln som lösenord — inte en Bearer-token.",
          },
        ],
      },
      {
        heading: "Få det här byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab bygger exakt den här pipelinen: leads från en källa, klassificerade och poängsatta av AI mot din ICP och loggade i ditt CRM, som paketet Lead Capture & Scoring ({{price:leadScoring}}, engångspris). Att koppla outreach-, telefoni- eller berikningsverktyg till HubSpot eller Attio är paketet CRM Integration ({{price:crmIntegration}}, engångspris). De flesta uppsättningar tar 1–3 veckor, och varje projekt inkluderar grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt 30-minuters Health Check-samtal.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Hur rankar AI-leadscoring leads?",
        a: "Att ranka leads genom att kombinera engagemangssignaler (vad ett lead gör) med fit-signaler (hur väl det matchar din ideala kundprofil), där AI antingen är inbyggd i CRM:et — som HubSpots AI-leadpoäng — eller körs utanför det och klassificerar svar och räknar ut en fit-poäng som skrivs tillbaka via API:et.",
      },
      {
        q: "Vad kräver HubSpots verktyg för leadscoring?",
        a: "Marketing Hub eller Sales Hub Professional eller Enterprise. AI-byggda kontaktpoäng kräver Marketing Hub Enterprise och minst 50 kontakter — 25 konverterade och 25 icke-konverterade — för att generera en poäng.",
      },
      {
        q: "Har Attio inbyggd leadscoring?",
        a: "Inget särskilt verktyg för poängsättning och ingen poängfälttyp. På Pro, Enterprise och Ultra kan ett formula-attribut räkna ut en poängsumma automatiskt; annars bor poäng i number- eller select-attribut som fylls av arbetsflöden — inklusive AI-agentsteg, som Attio marknadsför som en Scoring Agent — eller av ett externt verktyg via API:et.",
      },
      {
        q: "Hur skriver jag en poäng till HubSpot eller Attio utifrån?",
        a: "HubSpot: skapa en egen number-egenskap och gör sedan PATCH /crm/v3/objects/contacts/{contactId}, eller använd batch-endpointerna för update och upsert. Attio: PATCH /v2/objects/{object}/records/{record_id} med en Bearer-token som har scopen record_permission:read-write och object_configuration:read.",
      },
    ],
    sources: [
      { label: "HubSpot Knowledge Base — Overview of the lead scoring tool", url: "https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool" },
      { label: "HubSpot Knowledge Base — Build lead scores to qualify contacts, companies, and deals", url: "https://knowledge.hubspot.com/scoring/build-lead-scores" },
      { label: "HubSpot Knowledge Base — Build contact lead scores with AI", url: "https://knowledge.hubspot.com/scoring/build-lead-scores-with-ai" },
      { label: "HubSpot Developers — Properties API", url: "https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide" },
      { label: "HubSpot Developers — Contacts API", url: "https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/contacts/guide" },
      { label: "Attio Help — Formula attributes", url: "https://attio.com/help/reference/managing-your-data/attributes/formula-attributes" },
      { label: "Attio Docs — Number attributes", url: "https://docs.attio.com/rest-api/attribute-types/attribute-types-number" },
      { label: "Attio Docs — Select attributes", url: "https://docs.attio.com/rest-api/attribute-types/attribute-types-select" },
      { label: "Attio Docs — Rating attributes", url: "https://docs.attio.com/rest-api/attribute-types/attribute-types-rating" },
      { label: "Attio Docs — Authenticating requests", url: "https://docs.attio.com/rest-api/guides/authentication" },
      { label: "Attio Docs — Update a record", url: "https://docs.attio.com/rest-api/endpoint-reference/records/update-a-record-append-multiselect-values" },
      { label: "Attio Docs — Webhooks", url: "https://docs.attio.com/rest-api/guides/webhooks" },
      { label: "Attio Help — Overview of workflows", url: "https://attio.com/help/reference/automations/workflows/overview-of-workflows" },
      { label: "Attio Help — Workflows block library", url: "https://attio.com/help/reference/automations/workflows/workflows-block-library" },
      { label: "Attio — MQL Scoring workflow template", url: "https://attio.com/templates/revenue-operations/mql-scoring" },
      { label: "Attio — Agents and automations", url: "https://attio.com/platform/automations" },
      { label: "lemlist Developer — Authentication", url: "https://developer.lemlist.com/api-reference/getting-started/authentication" },
      { label: "lemlist Developer — Add Webhook", url: "https://developer.lemlist.com/api-reference/endpoints/webhooks/add-webhook" },
      { label: "lemlist Developer — Get Many Activities", url: "https://developer.lemlist.com/api-reference/endpoints/activities/get-many-activities" },
    ],
    related: ["website-visitor-identification", "attio-workflows-automation", "attio-vs-hubspot-automation"],
    updated: "2026-11-13",
  },
  {
    key: "website-visitor-identification",
    slug: "identifiera-webbplatsbesokare",
    category: "crm",
    navLabel: "Identifiera besökare",
    primaryKeyword: "identifiera företag som besöker webbplatsen",
    title: "Identifiera webbplatsbesökare: så funkar det",
    description:
      "Så fungerar identifiering av webbplatsbesökare: omvänd IP-uppslagning, vad verktygen kan och inte kan se, GDPR och cookiesamtycke samt HubSpots buyer intent.",
    h1: "Identifiera webbplatsbesökare: så fungerar det och var gränserna går",
    intro:
      "Verktyg för besöksidentifiering matchar den anonyma trafiken på din webbplats mot företag, med hjälp av ett spårningsskript, omvänd IP-uppslagning och företagsdatabaser. De identifierar företag, inte personer, deras täckning beror på vilka nätverk besökarna surfar från, och i EU faller de rakt in under GDPR och reglerna om cookiesamtycke.",
    keyFacts: [
      "Identifieringen kombinerar ett spårningsskript, spårningscookies, omvänd IP-uppslagning, privata databaser och maskininlärning — besök matchas mot företag, inte mot enskilda personer.",
      "Dealfronts Leadfeeder vägrar uttryckligen att publicera en typisk identifieringsgrad: täckningen varierar med publiken, och besök från konsumentoperatörer filtreras bort och visas inte.",
      "Distansarbetare kan i huvudsak identifieras när de surfar via företagets VPN.",
      "EU-domstolen slog i Breyer (C-582/14) fast att en dynamisk IP-adress kan vara personuppgifter för en webbplatsoperatör, och GDPR:s skäl 30 nämner IP-adresser bland online-identifikatorer.",
      "HubSpots buyer intent matchar besök mot kända företags IP-adresser; att visa fler än 20 företag per vy kräver HubSpot Credits och en betald prenumeration.",
    ],
    sections: [
      {
        heading: "Hur fungerar identifiering av webbplatsbesökare?",
        blocks: [
          {
            type: "p",
            text: "Mekanismen, så som Dealfronts hjälpcenter för Leadfeeder beskriver den för sin egen spårare: ett skript på din webbplats fångar varje besök, och identifieringen kombinerar spårningscookies, omvänd IP-uppslagning, privata databaser, analysdata och maskininlärning. Ett företag äger oftast sin domän och sitt kontors IP-intervall, så ett besök från det nätverket kan matchas mot företaget. IP-baserad geolokalisering lägger till besökarens region.",
          },
          {
            type: "p",
            text: "Trafik som inte kan matchas mot ett företag lämnas utanför: Leadfeeder säger att de varken tar betalt för — eller ens visar — besök från konsumentoperatörer. Det du ser är den identifierade delen av din trafik, inte hela.",
          },
        ],
      },
      {
        heading: "Vad verktygen inte kan se",
        blocks: [
          {
            type: "ul",
            items: [
              "Enskilda personer. Leadfeeder uppger att det inte går att veta exakt vem som besökte webbplatsen utan att besökaren identifierar sig själv via ett formulär eller en registrering, och att identifiering av enskilda besökare bedöms vara olaglig i många länder.",
              "Det mesta av hemtrafiken. Distansarbetare kan identifieras i huvudsak när de surfar via företagets VPN; på en privat uppkoppling syns de som operatörstrafik och filtreras bort.",
              "En garanterad procentsats. Leadfeeders eget hjälpcenter säger att det inte finns något ärligt sätt att lova en identifieringsgrad, eftersom den varierar med varje webbplats publik — och varnar för att tjänster som lovar en fast procentsats sannolikt extrapolerar från ett fåtal konton.",
            ],
          },
        ],
      },
      {
        heading: "GDPR och cookiesamtycke",
        blocks: [
          {
            type: "p",
            text: "Två separata regler gäller i EU. För det första kan IP-adresser vara personuppgifter: GDPR:s artikel 4.1 definierar personuppgifter så att online-identifikatorer ingår, skäl 30 nämner IP-adresser och cookie-identifierare bland dem, och EU-domstolen slog i Breyer (C-582/14, avgjort under GDPR:s föregångardirektiv) fast att en dynamisk IP-adress utgör personuppgifter för en webbplatsoperatör som har lagliga medel att koppla den till besökaren via internetleverantören.",
          },
          {
            type: "p",
            text: "För det andra kräver ePrivacy-direktivets artikel 5.3 samtycke för att lagra information på, eller läsa information från, en besökares enhet — med snäva undantag för det som är strikt nödvändigt för att tillhandahålla tjänsten besökaren bett om. En besöksidentifierande spårare som sätter eller läser cookies faller under den regeln oavsett om uppgifterna räknas som personuppgifter, och det är därför de här verktygen hör hemma bakom en cookiebanner i EU.",
          },
          {
            type: "note",
            text: "Det här beskriver reglerna på en övergripande nivå. Det är inte juridisk rådgivning; hur de gäller din uppsättning beror på dina verktyg och din rättsliga grund.",
          },
        ],
      },
      {
        heading: "Besöksidentifiering i HubSpot",
        blocks: [
          {
            type: "p",
            text: "HubSpots nuvarande funktion för det här är buyer intent. HubSpots spårningskod på din webbplats samlar in besöksdata, som webbplatsaktivitet och IP-adresser, och buyer intent kopplar anonyma webbesökare till kända företags IP-adresser. Vad HubSpot dokumenterar, per oktober 2026:",
          },
          {
            type: "ul",
            items: [
              "Funktionen listas för prenumerationerna Starter, Professional och Enterprise, med HubSpot Credits som krav för vissa funktioner.",
              "Att visa fler än 20 företag per vy kräver HubSpot Credits och en betald prenumeration; att lägga till företag och spåra deras intentsignaler förbrukar båda credits, medan filter och exkluderingar inte gör det.",
              "Filter för besöksperiod täcker som mest de senaste 90 dagarna, och företag som läggs till från buyer intent får postkällan \"Buyer-Intent\".",
              "HubSpots egen artikel noterar att efterlevnad av dataskyddslagar kan kräva en cookiebanner på din webbplats.",
            ],
          },
        ],
      },
      {
        heading: "Från identifierat företag till poängsatt lead",
        blocks: [
          {
            type: "p",
            text: "Identifieringen i sig ger bara en lista. Värdet kommer av det som händer sedan — ett vanligt mönster, beskrivet som steg; det visar hur delarna hänger ihop, inte en TascaLab-fallstudie:",
          },
          {
            type: "ol",
            items: [
              "Identifiera: spåraren rapporterar vilka företag som besökte webbplatsen och vad de tittade på.",
              "Berika: varje företag slås upp för storlek, bransch och land.",
              "Poängsätt: företaget jämförs med din ideala kundprofil och får en fit-poäng.",
              "Logga: företaget och dess poäng landar i ditt CRM — en företagspost i HubSpot eller en post i Attio.",
              "Sammanfatta: en schemalagd sammanställning, rankad efter poäng, går till e-post eller Slack så att säljarna ser de bästa kontona först.",
            ],
          },
        ],
      },
      {
        heading: "Få det här byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab bygger det här som paketet Lead Capture & Scoring ({{price:leadScoring}}, engångspris): leads från en källa — webbplatsbesökare, ett formulär eller outreach-svar — klassificerade och poängsatta av AI och loggade i ditt CRM, med aviseringar till e-post eller Slack. Att koppla de omgivande verktygen till HubSpot eller Attio är paketet CRM Integration ({{price:crmIntegration}}, engångspris). De flesta uppsättningar tar 1–3 veckor, och varje projekt inkluderar grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt 30-minuters Health Check-samtal.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Kan besöksidentifiering tala om vem som besökte min webbplats?",
        a: "Den identifierar företag, via deras nätverk — inte personer. Leverantörerna uppger att det krävs att besökaren identifierar sig själv via ett formulär eller en registrering för att veta exakt vem som var där, och att identifiering av enskilda bedöms vara olaglig i många länder.",
      },
      {
        q: "Hur stor andel av besökarna kan identifieras?",
        a: "Det finns ingen ärlig fast procentsats. Leadfeeders hjälpcenter vägrar publicera en, eftersom täckningen beror på varje webbplats publik; trafik från konsumentoperatörer filtreras bort helt, och distansarbetare kan identifieras i huvudsak när de använder företagets VPN.",
      },
      {
        q: "Är IP-baserad besöksidentifiering laglig enligt GDPR?",
        a: "IP-adresser kan vara personuppgifter (Breyer, C-582/14; GDPR:s skäl 30), och spårare som sätter eller läser cookies kräver samtycke enligt ePrivacy-direktivets artikel 5.3, vilket är skälet till att de här verktygen hör hemma bakom en samtyckesbanner i EU. Det här är inte juridisk rådgivning.",
      },
      {
        q: "Vad kräver HubSpots buyer intent?",
        a: "HubSpots spårningskod på din webbplats och en Starter-, Professional- eller Enterprise-prenumeration. Att visa fler än 20 företag per vy kräver HubSpot Credits, att lägga till företag och spåra intentsignaler förbrukar credits, och besöksfilter täcker som mest de senaste 90 dagarna.",
      },
    ],
    sources: [
      { label: "Leadfeeder (Dealfront) Help — How Does Web Visitors Identify Companies?", url: "https://help.leadfeeder.com/en/articles/3385515-how-does-leadfeeder-identify-leads" },
      { label: "EUR-Lex — Regulation (EU) 2016/679 (GDPR)", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679" },
      { label: "CJEU — Press Release No 112/16, Judgment in Case C-582/14 Breyer", url: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2016-10/cp160112en.pdf" },
      { label: "EUR-Lex — Consolidated Directive 2002/58/EC (ePrivacy), Article 5(3)", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02002L0058-20091219" },
      { label: "HubSpot Knowledge Base — Use buyer intent data to identify companies ready to buy", url: "https://knowledge.hubspot.com/reports/use-buyer-intent" },
    ],
    related: ["ai-lead-scoring", "hubspot-zendesk-integration", "attio-workflows-automation"],
    updated: "2026-11-12",
  },
  {
    key: "lemlist-hubspot-attio-reply-sync",
    slug: "lemlist-hubspot-integration-attio-svar",
    category: "crm",
    navLabel: "lemlist-svar till CRM",
    primaryKeyword: "lemlist HubSpot-integration",
    title: "lemlist HubSpot-integration, Attio och webhooks för svar",
    description:
      "Vad lemlists HubSpot- och Attio-integrationer loggar när ett lead svarar, var de tar stopp och hur du klassificerar svar och loggar dem på rätt affär via API.",
    h1: "lemlist-svar i HubSpot och Attio: inbyggd synk och egen svarshantering",
    intro:
      "lemlists inbyggda HubSpot-integration loggar svar via mejl och LinkedIn på den HubSpot-kontakt vars e-postadress matchar leadet. I Attio kommer aktivitet från lemlist in via arbetsflöden i Attio eller via lemlists egen tvåvägssynk. Om du vill att varje svar ska få en etikett, loggas på rätt affär och meddelas i Slack bygger du det på webhooks från lemlist och CRM-systemens API:er.",
    keyFacts: [
      "lemlists HubSpot-integration sparar mejlsvar som e-post i HubSpot, LinkedIn-svar som LinkedIn-meddelanden och markeringar som intresserad eller inte intresserad som anteckningar.",
      "Aktiviteterna hamnar på den HubSpot-kontakt vars e-postadress matchar lemlist-leadet, så snart de inträffar.",
      "Attios lemlist-app tar bara in aktivitet via arbetsflöden i Attio. lemlists separata tvåvägssynk loggar kampanjaktivitet på Attios tidslinje.",
      "En webhook i lemlist kan ha en hemlighet (secret), som lemlist skickar tillbaka i JSON-bodyn i varje anrop.",
      "HubSpot använder e-postadressen som unik identifierare för kontakter. Attios upsert-endpoint avvisar ett matchningsvärde som passar in på fler än en post.",
    ],
    sections: [
      {
        heading: "Synkar lemlist svar till HubSpot?",
        blocks: [
          {
            type: "p",
            text: "Ja, som aktiviteter på kontakten. lemlists inbyggda HubSpot-integration synkar kontakter, företag och mappade fält åt båda hållen och loggar kampanjaktivitet i HubSpot. I inställningarna under Activities slår du på eller av loggningen per aktivitetstyp och väljer vilken aktivitetstyp i HubSpot var och en ska bli. lemlists artikel om mappningen listar de här standardvalen:",
          },
          {
            type: "table",
            caption: "Så visas aktiviteter från lemlist i HubSpot (lemlist Help Center, kontrollerad i december 2026)",
            head: ["Aktivitet i lemlist", "Sparas i HubSpot som"],
            rows: [
              ["Mejl skickat eller besvarat", "E-post"],
              ["Mejl öppnat, klickat, studsat eller misslyckat", "Anteckning"],
              ["Leadet avregistrerade sig själv från kampanjen", "Anteckning"],
              ["LinkedIn-meddelande skickat eller besvarat", "LinkedIn-meddelande"],
              ["Andra LinkedIn-åtgärder, till exempel profilbesök och inbjudningar", "Anteckning"],
              ["Leadet markerat som intresserat eller inte intresserat", "Anteckning"],
              ["Samtal som ringts via lemlist", "Samtal"],
            ],
          },
          {
            type: "p",
            text: "Aktiviteterna kopplas till den HubSpot-kontakt vars e-postadress matchar lemlist-leadet, och lemlist uppger att de sparas när de inträffar. Ändringar i kontakter och fält synkas normalt på 2 till 10 minuter. Ett HubSpot-konto kan inte kopplas till mer än ett lemlist-team, och triggers för att skapa affärer ställs in per kampanj. lemlists integrationssida säger att integrationen fungerar med alla betalda HubSpot-planer, och per december 2026 listar lemlists prissida 'CRM (Hubspot, Salesforce, Pipedrive)' på alla tre planerna.",
          },
          {
            type: "note",
            text: "Mappningsartikeln beskriver aktiviteter på kontakten. Den säger inte om de når en affär eller innehåller hela svarstexten, så testa ett svar mot en affär innan du förlitar dig på det.",
          },
        ],
      },
      {
        heading: "Har lemlist en inbyggd Attio-integration?",
        blocks: [
          {
            type: "p",
            text: "Ja, två. Den första är Attios lemlist-app, som installeras från Apps i Attio och kopplas med en API-nyckel för arbetsytan från lemlists Settings och sedan Integrations. Den lägger till personer i kampanjer från deras post och lägger till lemlist-steg i arbetsflöden i Attio, men den kopierar inte aktivitet på egen hand. Attios hjälpcenter säger: \"No, lemlist activity reaches Attio through workflows.\" Appen ger ett arbetsflöde:",
          },
          {
            type: "ul",
            items: [
              "En trigger, 'New activity', med händelser som 'Lead replied to an email', 'Lead replied on any channel' och 'Lead marked as interested on any channel'.",
              "Steg som Add to campaign, Create task, Get leads by email och Pause lead.",
              "Bara aktiviteterna på lemlists triggerlista; andra aktiviteter kan inte starta ett arbetsflöde.",
            ],
          },
          {
            type: "p",
            text: "Den andra är lemlists egen Attio-integration, som kopplas inne i lemlist via Settings, Integrations, Attio. lemlist säger att den håller personer, företag, anteckningar, uppgifter och affärer synkade åt båda hållen och loggar outreach på Attios tidslinje, och en kampanjinställning, 'Create a deal when lead is marked as interested in lemlist', skapar affären. När den här synken är på rekommenderar lemlist att du stänger av alla arbetsflöden i Attio som loggar samma svar, för att undvika dubbletter.",
          },
        ],
      },
      {
        heading: "Vad en webhook för svar i lemlist ger dig",
        blocks: [
          {
            type: "p",
            text: "Egen svarshantering börjar med en webhook: en POST till /hooks med en targetUrl, en valfri händelsetyp och ett valfritt campaignId. Användaren bakom API-nyckeln behöver behörigheten 'Edit integrations', annars returnerar lemlist 403. Detaljer som spelar roll för loggning i CRM:et:",
          },
          {
            type: "ul",
            items: [
              "Svarshändelserna är per kanal: emailsReplied, linkedinReplied, whatsappReplied och smsReplied. Gruppen warmed utlöses av ett svar i vilken av dem som helst.",
              "lemlists guide för svarsaviseringar visar en emailsReplied-payload med svaret som text och html, plus messagePreview, subject, leadEmail, campaignName och sendUserEmail.",
              "När någon annan än leadet svarar har händelsen isThirdPartyReply: true och saknar campaignId, leadId och sequenceId, så routa den separat.",
              "En hemlighet som anges när webhooken skapas lagras krypterad och skickas tillbaka i bodyn i varje anrop, så att din endpoint kan avvisa anrop som saknar den. För att ändra den raderar du webhooken och skapar en ny.",
              "Om din endpoint svarar 404 eller 410, eller om dess värdnamn inte går att slå upp, inaktiverar lemlist webhooken och meddelar dess ägare.",
              "Sedan den 30 mars 2026 kommer avregistreringar som entityUnsubscribed eller variableUnsubscribed i stället för emailsUnsubscribed.",
            ],
          },
          {
            type: "p",
            text: "Alternativet isFirst begränsar en webhook till den första aktiviteten. lemlists guide använder det så att en avisering inte utlöses igen när det blir ett fram och tillbaka, men en logg i CRM:et behöver oftast varje svar. lemlists API tillåter 20 anrop per 2 sekunder per API-nyckel.",
          },
        ],
      },
      {
        heading: "Hur loggar du lemlist-svar på rätt affär?",
        blocks: [
          {
            type: "p",
            text: "Jag byggde det här åt ett B2B-säljteam som förde in outreach-svar i sitt CRM för hand. AI klassificerar nu varje lemlist-svar och loggar det på rätt affär i HubSpot och Attio, med aviseringar i Slack, och inget missas. Stegen nedan är det allmänna mönstret, inte det teamets exakta uppsättning, och de körs i n8n, Make eller en liten tjänst i dina egna konton:",
          },
          {
            type: "ol",
            items: [
              "Ta emot: kontrollera webhookens hemlighet och hoppa över händelsen om du redan har sparat dess _id.",
              "Klassificera: en AI-modell läser svaret och returnerar en etikett från en fast lista (intresserad, inte nu, inte intresserad, frånvarande, fel person, avregistrering) och en sammanfattning på en rad. Oklara svar går till en person.",
              "Hitta eller skapa kontakten via e-postadressen och företaget via domänen.",
              "Hitta kontaktens öppna affär, eller skapa en när etiketten är intresserad.",
              "Logga svaret, dess etikett och sammanfattningen på affären och kontakten.",
              "Uppdatera affärsstadiet, eller en egenskap för svarsstatus, så att det matchar etiketten.",
              "Avisera teamet i Slack med etiketten, sammanfattningen och en länk till posten.",
              "Stäng loopen i lemlist: markera leadet som intresserat eller inte intresserat, pausa det eller avregistrera det.",
            ],
          },
          {
            type: "p",
            text: "För aviseringar är en inkommande webhook i Slack (incoming webhook) enklast. Den postar till en kanal som väljs vid installationen och som du inte kan ändra per meddelande, och dess URL innehåller en hemlighet, så håll den borta från delad kod.",
          },
        ],
      },
      {
        heading: "Svarsetiketter och vad var och en ska utlösa",
        blocks: [
          {
            type: "p",
            text: "Etiketterna bestämmer du själv. Här är sex vanliga etiketter och vad var och en ska utlösa, med lemlists egna API-anrop där de passar in:",
          },
          {
            type: "ul",
            items: [
              "Intresserad: flytta eller skapa affären och avisera ägaren. POST /leads/interested/{leadIdOrEmail} markerar leadet som intresserat i alla lemlist-kampanjer.",
              "Inte nu: håll affären öppen, logga orsaken och skapa en uppföljningsuppgift till det datum leadet angav.",
              "Inte intresserad: stäng affären som förlorad och skicka POST /leads/notinterested/{leadIdOrEmail}.",
              "Frånvarande: logga svaret utan att ändra stadiet. POST /leads/pause/{leadId} pausar leadet i en kampanj eller i alla tills du återupptar det.",
              "Fel person: logga svaret, flagga affären för granskning och lägg till en ny kontakt om svaret nämner rätt person.",
              "Avregistrering: registrera avregistreringen i CRM:et och skicka POST /v2/unsubscribes/variables/{value}, som tar en e-postadress, en domän, en LinkedIn-URL eller ett telefonnummer.",
            ],
          },
          {
            type: "note",
            text: "Ett svar som felaktigt får etiketten inte intresserad kan stänga en levande affär. Tills du litar på etiketterna bör en person godkänna ändringar av stadiet till förlorad.",
          },
        ],
      },
      {
        heading: "API-anropen i HubSpot och Attio",
        blocks: [
          {
            type: "p",
            text: "HubSpots aktuella referens använder datumversionerade sökvägar som /crm/objects/2026-09/. HubSpot säger att många v3-endpoints har identiska kontrakt, och stödet för äldre API:er från v1 till v4 upphör i september 2027.",
          },
          {
            type: "table",
            caption: "Logga ett svar via API:et (leverantörsdokumentation, kontrollerad i december 2026)",
            head: ["Steg", "HubSpot", "Attio"],
            rows: [
              [
                "Hitta eller skapa personen",
                "GET /crm/objects/2026-09/contacts/{email}?idProperty=email, eller batch-upsert med idProperty email",
                "PUT /v2/objects/people/records?matching_attribute=email_addresses",
              ],
              [
                "Företag",
                "Kontaktens associerade företag",
                "Genereras eller matchas från personens e-postdomän",
              ],
              [
                "Hitta affären",
                "GET /crm/objects/2026-09/contacts/{contactId}/associations/deals",
                "Personens associated_deals",
              ],
              [
                "Logga svaret",
                "POST /crm/objects/2026-09/notes med hs_timestamp och hs_note_body, associationstyperna 202 (kontakt) och 214 (affär)",
                "POST /v2/notes med parent_object deals, parent_record_id, title, format och content",
              ],
              [
                "Uppdatera stadiet",
                "PATCH /crm/objects/2026-09/deals/{dealId} med stadiets interna ID",
                "Skriv statusens titel till stage-attributet",
              ],
              [
                "Anropsgränser",
                "Sökning: fem anrop per sekund per konto",
                "100 läsningar och 25 skrivningar per sekund",
              ],
            ],
          },
          {
            type: "p",
            text: "I HubSpot ska du slå upp en kontakt som du just har skapat via e-postadressen, inte via sökning: nya eller uppdaterade poster kan ta en stund att dyka upp i sökresultaten. Ett svar kan också loggas som ett mejl med hs_email_direction INCOMING_EMAIL, eller ett LinkedIn-svar som en kommunikation med hs_communication_channel_type LINKEDIN_MESSAGE. Om lemlists inbyggda integration redan loggar svar kan du lägga till din etikett som en anteckning eller stänga av loggningen av svar i lemlist, så att svaren inte visas två gånger.",
          },
          {
            type: "p",
            text: "I Attio är objektet Deals avstängt som standard tills en administratör slår på det. Dess stadium är ett status-attribut vars alternativ varje arbetsyta kan ändra, och att skriva en status som inte finns ger ett fel, så mappa etiketterna till de namn dina stadier faktiskt har.",
          },
        ],
      },
      {
        heading: "Dubbletter, omförsök och personuppgifter",
        blocks: [
          {
            type: "ul",
            items: [
              "Leveranser: spara varje händelses _id och hoppa över upprepningar. lemlist dokumenterar leverans minst en gång (at-least-once) för lead-händelser, så planera för upprepningar överallt.",
              "Poster: HubSpot behandlar e-postadressen som den primära unika identifieraren för kontakter. Attios upsert avvisar ett värde som matchar fler än en post, så matcha på ett unikt attribut som email_addresses eller domains.",
              "Tidslinje: varje POST till en notes-endpoint skapar en ny anteckning, så låt bara ett system logga varje svar.",
            ],
          },
          {
            type: "p",
            text: "Svar innehåller personuppgifter, till att börja med namn och e-postadresser. Håll pipelinen i dina egna konton för lemlist, CRM, automatisering och AI, skicka bara den text som modellen behöver och bestäm hur länge råa svar ska sparas.",
          },
          {
            type: "note",
            text: "Det här är allmän vägledning, inte juridisk rådgivning. Hur GDPR (dataskyddsförordningen) tillämpas beror på din uppsättning och din rättsliga grund.",
          },
        ],
      },
      {
        heading: "Få det här byggt",
        blocks: [
          {
            type: "p",
            text: "TascaLab bygger det här i de konton för lemlist, HubSpot och Attio som du redan har. Att logga lemlist-svar på rätt affär är paketet CRM Integration, {{price:crmIntegration}} till fast pris, som betalas en gång. AI-klassificering av varje svar, med poängsättning och aviseringar i Slack, är paketet Lead Capture & Scoring, {{price:leadScoring}}, som också betalas en gång. De flesta upplägg tar 1 till 3 veckor, med grundläggande dokumentation och 30 dagars support efter lansering. Du kan börja med ett kostnadsfritt Health Check-samtal på 30 minuter, där jag säger om lemlists inbyggda synk redan täcker det du behöver.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Skapar lemlists HubSpot-integration affärer?",
        a: "Det kan den. Triggers för att skapa affärer ställs in per kampanj i lemlist. Aktivitetsmappningen beskriver dock aktiviteter på kontakten, så testa vad som syns på själva affären.",
      },
      {
        q: "Finns det en inbyggd integration mellan lemlist och Attio?",
        a: "Ja, två. Attios lemlist-app lägger till en 'New activity'-trigger och lemlist-steg i arbetsflöden i Attio. lemlists egen Attio-integration, som kopplas i lemlist, synkar personer, företag, anteckningar, uppgifter och affärer åt båda hållen.",
      },
      {
        q: "Vilken webhook-händelse i lemlist utlöses när ett lead svarar?",
        a: "emailsReplied, linkedinReplied, whatsappReplied eller smsReplied, beroende på kanal. Gruppen warmed täcker ett svar i vilken av dem som helst. interested och notInterested utlöses när ett lead markeras.",
      },
      {
        q: "Hur hindrar jag att lemlist-svar visas två gånger i mitt CRM?",
        a: "Hoppa över webhook-händelser vars _id du redan har sparat, matcha personer på e-postadress och låt bara ett system, den inbyggda synken eller ditt arbetsflöde, logga svar på tidslinjen.",
      },
    ],
    sources: [
      { label: "lemlist Help Center — Map lemlist activities to HubSpot", url: "https://help.lemlist.com/en/articles/8735296-complete-mapping-of-lemlist-hubspot-activities" },
      { label: "lemlist Help Center — How to configure the HubSpot integration in lemlist", url: "https://help.lemlist.com/en/articles/10308771-how-to-configure-the-hubspot-integration-in-lemlist" },
      { label: "lemlist — HubSpot integration", url: "https://www.lemlist.com/integrations/hubspot" },
      { label: "lemlist — Pricing", url: "https://www.lemlist.com/pricing" },
      { label: "lemlist Help Center — Use the lemlist app in Attio to enroll and automate from Attio", url: "https://help.lemlist.com/en/articles/15554084-how-to-connect-attio-and-lemlist" },
      { label: "lemlist Help Center — Attio and lemlist: use cases and automation examples", url: "https://help.lemlist.com/en/articles/15554283-attio-and-lemlist-use-cases-and-automation-examples" },
      { label: "Attio Help — lemlist app", url: "https://attio.com/help/reference/apps/data-and-enrichment-apps/lemlist-app" },
      { label: "lemlist Developer — Add Webhook", url: "https://developer.lemlist.com/api-reference/endpoints/webhooks/add-webhook" },
      { label: "lemlist Developer — Send Slack notification upon lead positive reply", url: "https://developer.lemlist.com/guides/send-slack-notification-upon-lead-positive-reply" },
      { label: "lemlist Developer — Get Many Activities", url: "https://developer.lemlist.com/api-reference/endpoints/activities/get-many-activities" },
      { label: "lemlist Developer — Mark lead as interested", url: "https://developer.lemlist.com/api-reference/endpoints/leads/mark-lead-as-interested" },
      { label: "lemlist Developer — Mark lead as not interested", url: "https://developer.lemlist.com/api-reference/endpoints/leads/mark-lead-as-not-interested" },
      { label: "lemlist Developer — Pause lead", url: "https://developer.lemlist.com/api-reference/endpoints/leads/pause-lead" },
      { label: "lemlist Developer — Unsubscribe Variable", url: "https://developer.lemlist.com/api-reference/endpoints/unsubscribes/unsubscribe-variable" },
      { label: "HubSpot Developers — Contacts", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/contacts/guide" },
      { label: "HubSpot Developers — Search the CRM", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm" },
      { label: "HubSpot Developers — Associate records", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/associations/associate-records/guide" },
      { label: "HubSpot Developers — Notes", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/activities/notes/guide" },
      { label: "HubSpot Developers — Emails", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/activities/emails/guide" },
      { label: "HubSpot Developers — Communications", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/communications/guide" },
      { label: "HubSpot Developers — Deals", url: "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide" },
      { label: "HubSpot Developers — Migration guide", url: "https://developers.hubspot.com/docs/api-reference/legacy/migration-guide" },
      { label: "Attio Docs — Upsert a record", url: "https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record" },
      { label: "Attio Docs — Create a note", url: "https://docs.attio.com/rest-api/endpoint-reference/notes/create-a-note" },
      { label: "Attio Docs — Deals", url: "https://docs.attio.com/docs/standard-objects/standard-objects-deals" },
      { label: "Attio Docs — People", url: "https://docs.attio.com/docs/standard-objects/standard-objects-people" },
      { label: "Attio Docs — Companies", url: "https://docs.attio.com/docs/standard-objects/standard-objects-companies" },
      { label: "Attio Docs — Status attributes", url: "https://docs.attio.com/rest-api/attribute-types/attribute-types-status" },
      { label: "Attio Docs — Rate limiting", url: "https://docs.attio.com/rest-api/guides/rate-limiting" },
      { label: "Slack Developer Docs — Sending messages using incoming webhooks", url: "https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks" },
    ],
    related: ["ai-lead-scoring", "attio-vs-hubspot-automation", "attio-workflows-automation"],
    updated: "2026-12-04",
  },
];
