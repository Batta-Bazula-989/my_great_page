// About page and service pages, English. Other languages mirror this file exactly (see ./types.ts).
// Every claim here is one the site already makes elsewhere (homepage, pricing, articles); keep it that way.
// TascaLab's own prices are {{price:<id>}} tokens, filled in per language ("$700", "from $400").
import type { SitePages } from "./types";

const en: SitePages = {
  about: {
    navLabel: "About me",
    title: "About Roman Zakharenko, AI Automation Specialist | TascaLab",
    description:
      "Roman Zakharenko runs TascaLab alone: he builds and supports fixed-price lead, CRM and support automation for small B2B teams, inside the tools they use.",
    eyebrow: "About",
    h1: "About Roman Zakharenko",
    intro:
      "I'm Roman Zakharenko, an AI automation specialist. TascaLab is just me: I scope, build and support every automation myself, at a fixed price agreed before work starts. Most of my work is with B2B sales teams, ecommerce and fulfilment operations, connecting the CRM, helpdesk and outreach tools they already use.",
    sections: [
      {
        heading: "What I build",
        blocks: [
          { type: "p", text: "I automate the repetitive work around leads, CRM records and support tickets for small B2B teams:" },
          {
            type: "ul",
            items: [
              "Lead automation: leads from website visitors, forms and outreach replies classified by AI, scored against your ideal customer profile and logged to your CRM, with alerts to your team.",
              "CRM integration: HubSpot or Attio connected to outreach, calling and enrichment tools, so replies, calls and transcripts land on the right deal.",
              "Support automation: chat and voice bots, ticket routing and categorization, and automated reports, connected to Zendesk, Freshdesk or Jira.",
            ],
          },
          { type: "p", text: "Everything runs inside the tools you already use. I don't ask anyone to switch their CRM or helpdesk." },
        ],
      },
      {
        heading: "My background",
        blocks: [
          {
            type: "p",
            text: "I've worked in support myself: I handled tickets and built reports by hand, so I know which parts of a team's day automation should take over and which should stay with people. That shapes how I build. Automation handles the repetitive part and hands the rest to your team; it doesn't replace the team.",
          },
        ],
      },
      {
        heading: "Recent work",
        blocks: [
          {
            type: "ul",
            items: [
              "[Outreach reply handling](case:crm-call-meeting-reply-logging): AI classifies every lemlist reply and logs it to the right deal in HubSpot and Attio, with Slack alerts, for a B2B sales team that used to log replies by hand.",
              "Website visitor scoring: each identified company is scored against the client's ideal customer profile and logged to HubSpot, with a weekly recap ranked by score.",
              "[Automation platform migration](case:crm-call-meeting-reply-logging): when a team's automation platform announced it was shutting down, I moved 20+ production workflows to n8n. Everything was live before the deadline.",
            ],
          },
        ],
      },
      {
        heading: "Tools I work with",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM and outreach: HubSpot, Attio, lemlist",
              "Helpdesks and team chat: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Automation platforms: n8n (self-hosted or cloud) and Make",
              "AI: language models such as Anthropic's Claude for classification, scoring and replies; Retell AI for voice bots",
              "Messaging channels: WhatsApp, Telegram, Messenger and Instagram",
            ],
          },
        ],
      },
      {
        heading: "How I work",
        blocks: [
          {
            type: "ul",
            items: [
              "Fixed price, paid once. The price is agreed after the free Health Check, before any work starts. No retainer.",
              "Your accounts, your data. By default the automation runs in your own CRM, helpdesk, automation and AI accounts, and you own everything.",
              "Full documentation and handover, so your team can maintain what I build. No lock-in.",
              "Straight answers. If something isn't worth automating, I'll say so.",
              "30 days of support after launch. If something breaks in that window, I fix it.",
            ],
          },
        ],
      },
      {
        heading: "How I write the guides",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "The articles on this site are written for the teams I build for. I research and draft them with AI (Anthropic's Claude), working from the vendors' own documentation, and I read and approve every guide before it goes live. Every fact about a vendor, a price or a rule comes with its source, listed at the end of the article, and every article shows the date its facts were last checked. Prices and limits change, so I re-check them and change that date only when I have. The other language versions of the site are translated from English with AI, and each translated guide links to its English original.",
          },
        ],
      },
      {
        heading: "Reviews you can verify",
        blocks: [
          {
            type: "p",
            text: "Clients who hired me through Upwork left reviews there. I quote them word for word on the homepage and link to my Upwork profile, so you can check them yourself.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Lead automation",
      title: "AI Lead Scoring & Lead Automation for HubSpot and Attio",
      description:
        "Fixed-price lead automation for small B2B teams: AI classifies and scores leads from your website, forms or lemlist replies and logs them to HubSpot or Attio.",
      eyebrow: "Lead automation",
      h1: "Lead automation and AI lead scoring for HubSpot and Attio",
      intro:
        "I build lead automation that takes leads from one source, such as website visitors, a form or outreach replies, has AI classify and score each one against your ideal customer profile, and logs the result to HubSpot or Attio with an alert to your team. The Lead Capture & Scoring package is a fixed-price build ({{price:leadScoring}}, paid once), delivered in 1–3 weeks.",
      sections: [
        {
          heading: "What gets automated",
          blocks: [
            {
              type: "ul",
              items: [
                "New leads from one source: website visitors identified by company, a form, or replies to your outreach campaigns.",
                "AI classification, so every reply gets the same kind of label: interested, not now, wrong person.",
                "A fit score against your ideal customer profile: industry, company size, country, role or the tools a company uses.",
                "The lead, its label and its score written to the right record in HubSpot or Attio.",
                "Alerts to email or Slack, so the right person follows up while the lead is warm.",
              ],
            },
          ],
        },
        {
          heading: "How does AI lead scoring work?",
          blocks: [
            {
              type: "p",
              text: "A lead score combines fit signals, meaning who the lead is compared with your ideal customer profile, and engagement signals, meaning what the lead does: replies, visits, meetings booked. HubSpot has its own lead scoring tool on Marketing Hub or Sales Hub Professional and Enterprise. Attio has no dedicated scoring tool, but a number attribute filled by a workflow or the API, or on some plans a formula attribute, can hold the score.",
            },
            {
              type: "p",
              text: "When the signals that matter live outside the CRM, such as an outreach reply or an enrichment record, I calculate the score in the automation and write it back to the CRM through the API. A language model reads the reply or the record and labels it; the rules for the score are yours, written down before the build.",
            },
          ],
        },
        {
          heading: "What you need before we start",
          blocks: [
            {
              type: "ul",
              items: [
                "Admin access to your CRM (HubSpot or Attio) and to the lead source, such as lemlist or your form tool.",
                "Your ideal customer profile in plain words: who you sell to, and who you don't.",
                "A place for alerts: a Slack channel or an email address.",
                "Accounts with an AI provider and an automation platform (n8n or Make) in your company's name, so you own the setup.",
              ],
            },
          ],
        },
        {
          heading: "What it costs to run",
          blocks: [
            {
              type: "p",
              text: "The build is paid once. Running costs are charged by the tool providers, not by me: AI usage, billed per token by your AI provider, and the automation platform, either self-hosted n8n (free software; you pay for the server), n8n Cloud from €20/month or Make from $9/month (both billed annually). Your Health Check report estimates them for your volume.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Do I need HubSpot's paid lead scoring tool?",
          a: "Not necessarily. HubSpot's own lead scoring tool needs Marketing Hub or Sales Hub Professional or Enterprise. A score calculated outside HubSpot can be written to a contact or company property through the API instead; in the Health Check we check what your plan allows.",
        },
        {
          q: "Does this work with Attio?",
          a: "Yes. Attio has no dedicated scoring tool, so the score goes into a number attribute, written by a workflow or through the API. On the Pro, Enterprise and Ultra plans, a formula attribute can also add up points automatically.",
        },
        {
          q: "Which lead sources can you connect?",
          a: "One source per Lead Capture & Scoring package, such as identified website visitors, a form, or replies to lemlist campaigns. Any tool with an API or webhooks can almost certainly be connected; I confirm yours in the Health Check.",
        },
        {
          q: "What happens to the personal data in leads and replies?",
          a: "By default everything runs in your own CRM, automation and AI accounts, so the data stays in systems you control. If I host part of the automation, we sign a data processing agreement (Art. 28 GDPR) before any personal data is processed.",
        },
      ],
    },
    crm: {
      navLabel: "CRM automation",
      title: "HubSpot & Attio CRM Automation: Fixed-Price Integrations",
      description:
        "Fixed-price CRM integration for small B2B teams: HubSpot or Attio connected to outreach, calling and enrichment tools, with activity logged to the right deal.",
      eyebrow: "CRM integration & automation",
      h1: "HubSpot and Attio CRM automation and integrations",
      intro:
        "I connect your CRM, HubSpot or Attio, to the tools around it: outreach, calling and enrichment. Replies, calls and transcripts are logged to the right records automatically, with error handling and alerts. The CRM Integration package connects two tools for {{price:crmIntegration}}, paid once; bigger jobs, such as moving workflows between automation platforms, are scoped as Custom Automation.",
      sections: [
        {
          heading: "What gets automated",
          blocks: [
            {
              type: "ul",
              items: [
                "Outreach replies, for example from lemlist, logged to the right contact and deal.",
                "Calls and transcripts from your calling tool attached to the deal they belong to.",
                "Enrichment data written to company and contact records.",
                "Deal stages and properties updated when something happens in another tool.",
                "Workflow migrations between automation platforms, for example to n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot or Attio: what changes in the build?",
          blocks: [
            {
              type: "p",
              text: "Both CRMs have an API and webhooks, so the pattern is the same: an event in one tool starts a workflow that finds the right record and writes to it. The details differ. Which HubSpot workflows you can use depends on your Hubs and their editions, while Attio meters its workflows with credits. When the logic needs more than the CRM's own workflows allow, I build the integration in n8n or Make.",
            },
          ],
        },
        {
          heading: "Why integrations break, and how I build them",
          blocks: [
            {
              type: "p",
              text: "Most broken integrations fail quietly: a webhook stops firing, a token expires or a record can't be matched, and the gap often goes unnoticed. Every build includes error handling and alerts, so a failure reaches a person, plus edge-case testing before launch and documentation your team can follow.",
            },
          ],
        },
        {
          heading: "What it costs to run",
          blocks: [
            {
              type: "p",
              text: "The build is paid once. Running costs come from your automation platform: self-hosted n8n (free software; you pay for the server), n8n Cloud from €20/month or Make from $9/month (both billed annually). There are no AI fees unless the integration uses AI to classify or summarize text.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Which tools can you connect to HubSpot or Attio?",
          a: "Any tool with an API or webhooks, which covers most outreach, calling and enrichment tools. Bring the list to your Health Check and I'll confirm each one.",
        },
        {
          q: "Do I need to switch CRMs?",
          a: "No. I work with the CRM you already use. If you're choosing between HubSpot and Attio, my comparison of their workflows, limits, API and webhooks is a good place to start.",
        },
        {
          q: "Can you move our workflows from Zapier or Make to n8n?",
          a: "Yes. Migrations are scoped as Custom Automation ({{price:custom}}, fixed price), because the work depends on how many workflows you have. In one recent project I moved 20+ production workflows to n8n before the old platform shut down.",
        },
        {
          q: "Who owns the integration when you're done?",
          a: "You do. It runs in your own accounts, with full documentation and handover, and 30 days of support after launch.",
        },
      ],
    },
    support: {
      navLabel: "Support automation",
      title: "Customer Support Automation for Zendesk, Freshdesk, Jira",
      description:
        "Fixed-price customer support automation: AI chat and voice bots, ticket routing and automated reports, connected to Zendesk, Freshdesk or Jira.",
      eyebrow: "Support automation",
      h1: "Customer support automation for Zendesk, Freshdesk and Jira",
      intro:
        "I automate the repetitive part of customer support: chat and voice bots that answer common questions and calls, tickets routed, tagged and prioritized the moment they arrive, and reports sent on a schedule, all connected to your helpdesk. The Support Automation package costs {{price:supportAutomation}}, paid once, depending on what it includes.",
      sections: [
        {
          heading: "What gets automated",
          blocks: [
            {
              type: "ul",
              items: [
                "Chat bots on your website, WhatsApp, Telegram, Messenger or Instagram that answer common questions, collect customer details and hand the rest to your team.",
                "Voice bots that answer inbound calls, triage them and hand over cleanly to your team.",
                "Ticket routing: AI sorts each new ticket by topic and urgency, sets tags and priority, and assigns the right group.",
                "Automated reports: the support metrics your team pulls by hand, sent to email or Slack on a schedule.",
              ],
            },
          ],
        },
        {
          heading: "What should stay human?",
          blocks: [
            {
              type: "p",
              text: "Automation takes the repetitive part; people keep the rest. Complex, urgent or sensitive requests go to your team with the details the bot already collected, so the customer doesn't have to repeat themselves. We agree the handoff rules before anything goes live.",
            },
          ],
        },
        {
          heading: "Which helpdesks and channels?",
          blocks: [
            {
              type: "p",
              text: "I build inside Zendesk, Freshdesk and Jira Service Management, and connect other helpdesks that have an API or webhooks. Slack carries internal alerts and escalations. Bots run on your website and on WhatsApp, Telegram, Messenger or Instagram.",
            },
          ],
        },
        {
          heading: "What it costs to run",
          blocks: [
            {
              type: "ul",
              items: [
                "AI usage, billed per token by your AI provider, e.g. Claude Haiku 5.5 from $0.10 / $0.50 per million input / output tokens (Anthropic's list prices, October 2026).",
                "Automation platform: self-hosted n8n (free software; you pay for the server), n8n Cloud from €20/month or Make from $9/month (both billed annually).",
                "Voice bots only: voice platform per-minute fees, e.g. Retell AI from $0.07 per minute, plus the AI model and phone line.",
                "WhatsApp only: from 1 October 2026, 1,000 free service messages a month per business number, then Meta's per-message rate.",
              ],
            },
          ],
        },
        {
          heading: "I've done this work by hand",
          blocks: [
            {
              type: "p",
              text: "I've worked in support myself, handling tickets and building reports by hand, so I know what slows a support team down and which parts customers still want a person for.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Will a bot replace my support team?",
          a: "No. It answers the common, repetitive questions and hands everything else to your team. If you expect AI to replace your team, I'm not the right fit.",
        },
        {
          q: "Do I need to switch helpdesks?",
          a: "No. The automation is built inside the helpdesk you already use, such as Zendesk, Freshdesk or Jira Service Management.",
        },
        {
          q: "How does a build compare with an AI agent priced per resolution?",
          a: "Helpdesk AI agents are often billed per resolution, so the cost grows with your volume; a build is paid once, plus the running costs above. My free AI support agent cost calculator compares both at your volume.",
        },
        {
          q: "What happens after launch?",
          a: "30 days of support are included: if something breaks, I fix it. You get documentation so your team can maintain the automation; ongoing support is available but optional.",
        },
      ],
    },
  },
};

export default en;
