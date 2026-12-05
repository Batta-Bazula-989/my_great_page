// About page and service pages, Italian. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const it: SitePages = {
  about: {
    navLabel: "Chi sono",
    title: "Roman Zakharenko, specialista in automazione AI | TascaLab",
    description:
      "Roman Zakharenko gestisce TascaLab da solo: realizza e segue automazioni di lead, CRM e assistenza a prezzo fisso per piccoli team B2B, nei loro strumenti.",
    eyebrow: "Chi sono",
    h1: "Chi è Roman Zakharenko",
    intro:
      "Sono Roman Zakharenko, specialista in automazione AI. TascaLab sono solo io: definisco, realizzo e seguo personalmente ogni automazione, a un prezzo fisso concordato prima di iniziare. Lavoro soprattutto con team di vendita B2B, ecommerce e operazioni di logistica, collegando il CRM, l'helpdesk e gli strumenti di outreach che usano già.",
    sections: [
      {
        heading: "Cosa realizzo",
        blocks: [
          { type: "p", text: "Automatizzo il lavoro ripetitivo attorno a lead, record del CRM e ticket di assistenza per piccoli team B2B:" },
          {
            type: "ul",
            items: [
              "Automazione dei lead: i lead da visitatori del sito, moduli e risposte all'outreach vengono classificati dall'IA, valutati rispetto al tuo profilo di cliente ideale e registrati nel tuo CRM, con avvisi al tuo team.",
              "Integrazione CRM: HubSpot o Attio collegati a strumenti di outreach, chiamate e arricchimento, così risposte, chiamate e trascrizioni finiscono sul deal giusto.",
              "Automazione dell'assistenza: bot di chat e vocali, smistamento e categorizzazione dei ticket e report automatici, collegati a Zendesk, Freshdesk o Jira.",
            ],
          },
          { type: "p", text: "Tutto gira dentro gli strumenti che usi già. Non chiedo a nessuno di cambiare CRM o helpdesk." },
        ],
      },
      {
        heading: "Il mio percorso",
        blocks: [
          {
            type: "p",
            text: "Ho lavorato anch'io nell'assistenza: gestivo ticket e preparavo report a mano, quindi so quali parti della giornata di un team dovrebbe prendersi l'automazione e quali dovrebbero restare alle persone. È questo che guida il modo in cui lavoro. L'automazione si occupa della parte ripetitiva e passa il resto al tuo team; non sostituisce il team.",
          },
        ],
      },
      {
        heading: "Lavori recenti",
        blocks: [
          {
            type: "ul",
            items: [
              "Gestione delle risposte all'outreach: l'IA classifica ogni risposta da lemlist e la registra sul deal giusto in HubSpot e Attio, con avvisi su Slack, per un team di vendita B2B che prima registrava le risposte a mano.",
              "Scoring dei visitatori del sito: ogni azienda identificata viene valutata rispetto al profilo di cliente ideale del cliente e registrata in HubSpot, con un riepilogo settimanale ordinato per punteggio.",
              "Migrazione della piattaforma di automazione: quando la piattaforma di automazione di un team ne ha annunciato la chiusura, ho migrato oltre 20 workflow di produzione su n8n. Tutto era operativo prima della scadenza.",
            ],
          },
        ],
      },
      {
        heading: "Gli strumenti con cui lavoro",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM e outreach: HubSpot, Attio, lemlist",
              "Helpdesk e chat di team: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Piattaforme di automazione: n8n (self-hosted o cloud) e Make",
              "IA: modelli linguistici come Claude di Anthropic per classificazione, scoring e risposte; Retell AI per i bot vocali",
              "Canali di messaggistica: WhatsApp, Telegram, Messenger e Instagram",
            ],
          },
        ],
      },
      {
        heading: "Come lavoro",
        blocks: [
          {
            type: "ul",
            items: [
              "Prezzo fisso, pagato una volta. Il prezzo si concorda dopo l'Health Check gratuito, prima di iniziare qualsiasi lavoro. Nessun canone.",
              "I tuoi account, i tuoi dati. Per impostazione predefinita l'automazione gira nei tuoi account di CRM, helpdesk, automazione e IA, ed è tutto tuo.",
              "Documentazione completa e passaggio di consegne, così il tuo team può gestire ciò che realizzo. Nessun vincolo.",
              "Risposte dirette. Se non vale la pena automatizzare qualcosa, te lo dico.",
              "30 giorni di supporto dopo il lancio. Se in quel periodo qualcosa si rompe, lo sistemo io.",
            ],
          },
        ],
      },
      {
        heading: "Come scrivo le guide",
        blocks: [
          {
            type: "p",
            text: "Gli articoli di questo sito sono scritti per i team per cui realizzo automazioni. Faccio le ricerche e scrivo le bozze con l'IA (Claude di Anthropic), partendo dalla documentazione dei fornitori stessi, poi leggo e approvo ogni guida prima della pubblicazione. Ogni dato su un fornitore, un prezzo o una regola è accompagnato dalla sua fonte, indicata in fondo all'articolo, e ogni articolo mostra la data in cui i fatti sono stati verificati l'ultima volta. Prezzi e limiti cambiano, quindi li ricontrollo e aggiorno quella data solo dopo averlo fatto. Tutte le versioni del sito in lingue diverse dall'inglese, compresa questa, sono tradotte dall'inglese con l'IA, e ogni guida tradotta rimanda al suo originale in inglese.",
          },
        ],
      },
      {
        heading: "Recensioni che puoi verificare",
        blocks: [
          {
            type: "p",
            text: "I clienti che mi hanno ingaggiato tramite Upwork hanno lasciato lì le loro recensioni. Le cito parola per parola nella home page e rimando al mio profilo Upwork, così puoi verificarle tu stesso.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Automazione dei lead",
      title: "Lead scoring con IA e automazione dei lead: HubSpot e Attio",
      description:
        "Automazione dei lead a prezzo fisso per piccoli team B2B: l'IA classifica e valuta i lead da sito, moduli o risposte di lemlist e li scrive in HubSpot o Attio.",
      eyebrow: "Automazione dei lead",
      h1: "Automazione dei lead e lead scoring con IA per HubSpot e Attio",
      intro:
        "Realizzo automazioni che prendono i lead da una fonte, come i visitatori del sito, un modulo o le risposte all'outreach, li fanno classificare e valutare dall'IA uno per uno rispetto al tuo profilo di cliente ideale e registrano il risultato in HubSpot o Attio, con un avviso al tuo team. Il pacchetto Lead Capture & Scoring è una realizzazione a prezzo fisso ({{price:leadScoring}}, una tantum), consegnata in 1–3 settimane.",
      sections: [
        {
          heading: "Cosa viene automatizzato",
          blocks: [
            {
              type: "ul",
              items: [
                "Nuovi lead da una fonte: visitatori del sito identificati per azienda, un modulo o le risposte alle tue campagne di outreach.",
                "Classificazione con IA, così ogni risposta riceve lo stesso tipo di etichetta: interessato, non ora, persona sbagliata.",
                "Un punteggio di fit rispetto al tuo profilo di cliente ideale: settore, dimensione dell'azienda, paese, ruolo o gli strumenti che un'azienda usa.",
                "Il lead, la sua etichetta e il suo punteggio scritti nel record giusto in HubSpot o Attio.",
                "Avvisi via email o su Slack, così la persona giusta ricontatta il lead finché è caldo.",
              ],
            },
          ],
        },
        {
          heading: "Come funziona il lead scoring con IA?",
          blocks: [
            {
              type: "p",
              text: "Un lead score combina segnali di fit, cioè chi è il lead rispetto al tuo profilo di cliente ideale, e segnali di engagement, cioè cosa fa il lead: risposte, visite, meeting prenotati. HubSpot ha un proprio strumento di lead scoring con Marketing Hub o Sales Hub Professional ed Enterprise. Attio non ha uno strumento di scoring dedicato, ma il punteggio può stare in un attributo numero compilato da un workflow o dall'API o, con alcuni piani, in un attributo formula.",
            },
            {
              type: "p",
              text: "Quando i segnali che contano si trovano fuori dal CRM, come una risposta all'outreach o un record di arricchimento, calcolo il punteggio nell'automazione e lo riscrivo nel CRM tramite l'API. Un modello linguistico legge la risposta o il record e lo etichetta; le regole del punteggio sono tue, messe per iscritto prima della realizzazione.",
            },
          ],
        },
        {
          heading: "Cosa ti serve prima di iniziare",
          blocks: [
            {
              type: "ul",
              items: [
                "Accesso da amministratore al tuo CRM (HubSpot o Attio) e alla fonte dei lead, come lemlist o il tuo strumento per i moduli.",
                "Il tuo profilo di cliente ideale in parole semplici: a chi vendi e a chi no.",
                "Un posto per gli avvisi: un canale Slack o un indirizzo email.",
                "Account presso un fornitore di IA e una piattaforma di automazione (n8n o Make) intestati alla tua azienda, così la configurazione è tua.",
              ],
            },
          ],
        },
        {
          heading: "Quanto costa tenerla in funzione",
          blocks: [
            {
              type: "p",
              text: "La realizzazione si paga una volta. I costi di esercizio li addebitano i fornitori degli strumenti, non io: l'uso dell'IA, fatturato a token dal tuo fornitore di IA, e la piattaforma di automazione, cioè n8n self-hosted (software gratuito; il server lo paghi tu), n8n Cloud da 20 €/mese o Make da 9 $/mese (entrambi con fatturazione annuale). Il report del tuo Health Check li stima per i tuoi volumi.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Mi serve lo strumento di lead scoring a pagamento di HubSpot?",
          a: "Non necessariamente. Lo strumento di lead scoring di HubSpot richiede Marketing Hub o Sales Hub Professional o Enterprise. Un punteggio calcolato fuori da HubSpot può invece essere scritto in una proprietà del contatto o dell'azienda tramite l'API; nell'Health Check verifichiamo cosa consente il tuo piano.",
        },
        {
          q: "Funziona con Attio?",
          a: "Sì. Attio non ha uno strumento di scoring dedicato, quindi il punteggio va in un attributo numero, scritto da un workflow o tramite l'API. Con i piani Pro, Enterprise e Ultra, anche un attributo formula può sommare i punti automaticamente.",
        },
        {
          q: "Quali fonti di lead puoi collegare?",
          a: "Una fonte per ogni pacchetto Lead Capture & Scoring, come i visitatori del sito identificati, un modulo o le risposte alle campagne di lemlist. Qualsiasi strumento con API o webhook si può quasi certamente collegare; confermo il tuo nell'Health Check.",
        },
        {
          q: "Cosa succede ai dati personali contenuti nei lead e nelle risposte?",
          a: "Per impostazione predefinita tutto gira nei tuoi account di CRM, automazione e IA, quindi i dati restano in sistemi che controlli tu. Se ospito io una parte dell'automazione, firmiamo un accordo sul trattamento dei dati (art. 28 GDPR) prima di trattare qualsiasi dato personale.",
        },
      ],
    },
    crm: {
      navLabel: "Automazione del CRM",
      title: "Automazione e integrazioni CRM per HubSpot e Attio",
      description:
        "Integrazione CRM a prezzo fisso per piccoli team B2B: HubSpot o Attio collegati a outreach, chiamate e arricchimento, con le attività sul deal giusto.",
      eyebrow: "Integrazione e automazione del CRM",
      h1: "Automazione del CRM e integrazioni per HubSpot e Attio",
      intro:
        "Collego il tuo CRM, HubSpot o Attio, agli strumenti che gli girano attorno: outreach, chiamate e arricchimento. Risposte, chiamate e trascrizioni vengono registrate automaticamente sui record giusti, con gestione degli errori e avvisi. Il pacchetto CRM Integration collega due strumenti per {{price:crmIntegration}}, una tantum; i lavori più grandi, come spostare workflow tra piattaforme di automazione, si definiscono come Custom Automation.",
      sections: [
        {
          heading: "Cosa viene automatizzato",
          blocks: [
            {
              type: "ul",
              items: [
                "Le risposte all'outreach, per esempio da lemlist, registrate sul contatto e sul deal giusti.",
                "Chiamate e trascrizioni dal tuo strumento di chiamata allegate al deal a cui appartengono.",
                "Dati di arricchimento scritti nei record di aziende e contatti.",
                "Fasi e proprietà dei deal aggiornate quando succede qualcosa in un altro strumento.",
                "Migrazioni di workflow tra piattaforme di automazione, per esempio verso n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot o Attio: cosa cambia nella realizzazione?",
          blocks: [
            {
              type: "p",
              text: "Entrambi i CRM hanno un'API e i webhook, quindi lo schema è lo stesso: un evento in uno strumento avvia un workflow che trova il record giusto e ci scrive. Cambiano i dettagli. Quali workflow di HubSpot puoi usare dipende dai tuoi Hub e dalle loro edizioni, mentre Attio conteggia i suoi workflow in crediti. Quando la logica richiede più di quanto consentano i workflow nativi del CRM, realizzo l'integrazione in n8n o Make.",
            },
          ],
        },
        {
          heading: "Perché le integrazioni si rompono e come le realizzo",
          blocks: [
            {
              type: "p",
              text: "La maggior parte delle integrazioni si rompe in silenzio: un webhook smette di attivarsi, un token scade o un record non trova corrispondenza, e il buco spesso passa inosservato. Ogni realizzazione include gestione degli errori e avvisi, così un errore arriva a una persona, più test dei casi limite prima del lancio e una documentazione che il tuo team può seguire.",
            },
          ],
        },
        {
          heading: "Quanto costa tenerla in funzione",
          blocks: [
            {
              type: "p",
              text: "La realizzazione si paga una volta. I costi di esercizio vengono dalla tua piattaforma di automazione: n8n self-hosted (software gratuito; il server lo paghi tu), n8n Cloud da 20 €/mese o Make da 9 $/mese (entrambi con fatturazione annuale). Non ci sono costi di IA, a meno che l'integrazione non usi l'IA per classificare o riassumere testi.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Quali strumenti puoi collegare a HubSpot o Attio?",
          a: "Qualsiasi strumento con API o webhook, il che copre la maggior parte degli strumenti di outreach, chiamate e arricchimento. Porta l'elenco al tuo Health Check e te li confermo uno per uno.",
        },
        {
          q: "Devo cambiare CRM?",
          a: "No. Lavoro con il CRM che usi già. Se stai scegliendo tra HubSpot e Attio, il mio confronto tra i loro workflow, limiti, API e webhook è un buon punto di partenza.",
        },
        {
          q: "Puoi spostare i nostri workflow da Zapier o Make a n8n?",
          a: "Sì. Le migrazioni si definiscono come Custom Automation ({{price:custom}}, prezzo fisso), perché il lavoro dipende da quanti workflow hai. In un progetto recente ho migrato oltre 20 workflow di produzione su n8n prima che la vecchia piattaforma chiudesse.",
        },
        {
          q: "Di chi è l'integrazione quando hai finito?",
          a: "Tua. Gira nei tuoi account, con documentazione completa, passaggio di consegne e 30 giorni di supporto dopo il lancio.",
        },
      ],
    },
    support: {
      navLabel: "Automazione dell'assistenza",
      title: "Automazione assistenza clienti: Zendesk, Freshdesk e Jira",
      description:
        "Automazione dell'assistenza clienti a prezzo fisso: bot di chat e vocali AI, smistamento dei ticket e report automatici, collegati a Zendesk, Freshdesk o Jira.",
      eyebrow: "Automazione dell'assistenza",
      h1: "Automazione dell'assistenza clienti per Zendesk, Freshdesk e Jira",
      intro:
        "Automatizzo la parte ripetitiva dell'assistenza clienti: bot di chat e vocali che rispondono alle domande e alle chiamate più comuni, ticket smistati, taggati e prioritizzati appena arrivano e report inviati a orari programmati, tutto collegato al tuo helpdesk. Il pacchetto Support Automation costa {{price:supportAutomation}}, una tantum, a seconda di cosa include.",
      sections: [
        {
          heading: "Cosa viene automatizzato",
          blocks: [
            {
              type: "ul",
              items: [
                "Chatbot sul tuo sito, su WhatsApp, Telegram, Messenger o Instagram che rispondono alle domande comuni, raccolgono i dati dei clienti e passano il resto al tuo team.",
                "Bot vocali che rispondono alle chiamate in entrata, le smistano e le passano in modo pulito al tuo team.",
                "Smistamento dei ticket: l'AI classifica ogni nuovo ticket per argomento e urgenza, imposta tag e priorità e lo assegna al gruppo giusto.",
                "Report automatici: le metriche dell'assistenza che il tuo team estrae a mano, inviate via email o su Slack a orari programmati.",
              ],
            },
          ],
        },
        {
          heading: "Cosa dovrebbe restare alle persone?",
          blocks: [
            {
              type: "p",
              text: "L'automazione si prende la parte ripetitiva; alle persone resta il resto. Le richieste complesse, urgenti o delicate passano al tuo team con i dettagli che il bot ha già raccolto, così il cliente non deve ripetersi. Concordiamo le regole di passaggio prima che qualsiasi cosa vada in produzione.",
            },
          ],
        },
        {
          heading: "Quali helpdesk e quali canali?",
          blocks: [
            {
              type: "p",
              text: "Lavoro dentro Zendesk, Freshdesk e Jira Service Management e collego altri helpdesk che hanno API o webhook. Slack gestisce gli avvisi interni e le escalation. I bot girano sul tuo sito e su WhatsApp, Telegram, Messenger o Instagram.",
            },
          ],
        },
        {
          heading: "Quanto costa tenerla in funzione",
          blocks: [
            {
              type: "ul",
              items: [
                "Uso dell'AI, fatturato a token dal tuo fornitore di AI, ad es. Claude Haiku 5.5 da 0,10 $ / 0,50 $ per milione di token in input / output (prezzi di listino di Anthropic, ottobre 2026).",
                "Piattaforma di automazione: n8n self-hosted (software gratuito; il server lo paghi tu), n8n Cloud da 20 €/mese o Make da 9 $/mese (entrambi con fatturazione annuale).",
                "Solo bot vocali: tariffe al minuto della piattaforma vocale, ad es. Retell AI da 0,07 $ al minuto, più il modello AI e la linea telefonica.",
                "Solo WhatsApp: dal 1° ottobre 2026, 1.000 messaggi di servizio gratuiti al mese per ogni numero aziendale, poi la tariffa per messaggio di Meta.",
              ],
            },
          ],
        },
        {
          heading: "Ho fatto questo lavoro a mano",
          blocks: [
            {
              type: "p",
              text: "Ho lavorato anch'io nell'assistenza, gestendo ticket e preparando report a mano, quindi so cosa rallenta un team di assistenza e per quali parti i clienti vogliono ancora una persona.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Un bot sostituirà il mio team di assistenza?",
          a: "No. Risponde alle domande comuni e ripetitive e passa tutto il resto al tuo team. Se ti aspetti che l'AI sostituisca il tuo team, non sono la persona giusta.",
        },
        {
          q: "Devo cambiare helpdesk?",
          a: "No. L'automazione viene realizzata dentro l'helpdesk che usi già, come Zendesk, Freshdesk o Jira Service Management.",
        },
        {
          q: "Come si confronta una realizzazione con un agente AI pagato per risoluzione?",
          a: "Gli agenti AI degli helpdesk sono spesso fatturati per risoluzione, quindi il costo cresce con i tuoi volumi; una realizzazione si paga una volta, più i costi di esercizio indicati sopra. Il mio calcolatore gratuito del costo di un agente AI per l'assistenza confronta le due opzioni ai tuoi volumi.",
        },
        {
          q: "Cosa succede dopo il lancio?",
          a: "Sono inclusi 30 giorni di supporto: se qualcosa si rompe, lo sistemo io. Ricevi la documentazione, così il tuo team può gestire l'automazione; il supporto continuativo è disponibile ma facoltativo.",
        },
      ],
    },
  },
};

export default it;
