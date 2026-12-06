// Case studies: real builds, described only with facts from the work itself. No client names, and no
// detail that would identify a client. English only, like Privacy and Terms; pages in other languages
// link here in English. Rendered by src/pages/CaseStudy.tsx at /case-studies/<slug> and listed by
// src/pages/CaseStudies.tsx at /case-studies/. Block text can hold in-text links (see inlineLinks.ts).
import type { Block } from "./types";
import type { ServiceId } from "./site/types";
import type { CaseStudySlug } from "./caseStudyPaths";

export interface CaseStudy {
  slug: CaseStudySlug; // add new slugs to CASE_STUDY_SLUGS in caseStudyPaths.ts
  title: string; // <title>, ≤ 60 chars
  description: string; // meta description and card text, 120–160 chars
  navLabel: string; // breadcrumb and link text, ≤ 34 chars
  h1: string;
  intro: string;
  facts: { label: string; value: string }[]; // the "At a glance" list
  sections: { heading: string; blocks: Block[] }[];
  help: Block[]; // what TascaLab offers for similar work, shown in the closing panel
  service: ServiceId; // the service page the closing panel's "packages and prices" link leads to
  published: string; // ISO date the page first went live
}

export const CASE_STUDY_INDEX = {
  title: "Case studies: CRM and operations automation | TascaLab",
  description:
    "Automation builds described with the facts the work produced and no client names: CRM logging for sales calls, meetings and replies, and a fulfilment dashboard.",
  navLabel: "Case studies",
  h1: "Case studies",
  intro:
    "Recent builds, described with what was there before, what I built and what changed. Client names are left out, and so is anything that would identify a client.",
  eyebrow: "Case study",
  atAGlance: "At a glance",
  published: "Published",
  more: "More case studies",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "crm-call-meeting-reply-logging",
    title: "Case study: calls, meetings and replies logged to the CRM",
    description:
      "Outreach replies, sales calls and meetings logged on the right CRM deal with no manual entry: 20+ workflows moved from Relay.app to n8n, rebuilt on HubSpot.",
    navLabel: "CRM activity logging",
    h1: "Every sales reply, call and meeting logged on the right CRM deal",
    intro:
      "A construction-tech startup selling to US contractors wanted every outreach reply, sales call and meeting logged on the right deal in its CRM, with no manual entry. Its automations ran on Relay.app, which was shutting down. I moved 20+ workflows to n8n, and when the team switched its CRM from Attio to HubSpot, I rebuilt them on HubSpot with the same logic.",
    facts: [
      { label: "Client", value: "A construction-tech startup selling to US contractors, through an agency partner" },
      { label: "Goal", value: "Every reply, call and meeting on the right deal, with no manual entry" },
      { label: "Deadline", value: "Relay.app deleted paid accounts after 14 September 2026" },
      { label: "Scope", value: "20+ workflows moved to n8n, then rebuilt on HubSpot after a move from Attio" },
      { label: "Time", value: "Estimated at 30 hours, took 35" },
      { label: "Stack", value: "n8n, Attio and HubSpot APIs, Aircall, Fireflies, Granola, lemlist, Anthropic and OpenAI APIs" },
    ],
    sections: [
      {
        heading: "The goal and the deadline",
        blocks: [
          {
            type: "p",
            text: "The goal was every outreach reply, sales call and meeting logged on the right deal in the CRM, with no manual entry. The existing automations ran on Relay.app, which was shutting down: paid accounts would be deleted after 14 September 2026. Everything had to move before then.",
          },
        ],
      },
      {
        heading: "Outreach replies from lemlist",
        blocks: [
          {
            type: "p",
            text: "For each lemlist reply, the workflow finds or creates the company, the person and the deal. If the deal already exists, it only adds a note. A language model classifies every reply as interested, basic reply or not interested.",
          },
          {
            type: "p",
            text: "The general pattern, with lemlist's webhooks and the HubSpot and Attio APIs, is in my guide to [logging lemlist replies in HubSpot and Attio](lemlist-hubspot-attio-reply-sync).",
          },
        ],
      },
      {
        heading: "Aircall calls",
        blocks: [
          {
            type: "p",
            text: "One webhook, two branches. When a call ends, a call note is written on the matching deal. When Aircall finishes the transcript, a second note with the full transcript is added. Empty transcripts are skipped.",
          },
        ],
      },
      {
        heading: "Fireflies meetings",
        blocks: [
          {
            type: "p",
            text: "The Fireflies webhook delivered nothing, while 29 transcripts were created in 10 days. I replaced it with polling:",
          },
          {
            type: "ul",
            items: [
              "Every 15 minutes, with a 5-minute overlap between runs.",
              "A 10-day backfill on the first run.",
              "Deduplication, so each meeting is logged once.",
              "Personal email domains excluded, so the reps' own addresses are never matched as prospects.",
            ],
          },
        ],
      },
      {
        heading: "Granola call notes",
        blocks: [
          {
            type: "p",
            text: "Only external calls are logged. Internal attendees are filtered out by email domain.",
          },
        ],
      },
      {
        heading: "The migration and the CRM switch",
        blocks: [
          {
            type: "p",
            text: "I moved 20+ workflows from Relay.app to n8n. When the team switched its CRM from Attio to HubSpot, I rebuilt the automations on HubSpot with the same logic. The work was estimated at 30 hours and took 35.",
          },
          {
            type: "p",
            text: "The steps for a migration like this are in the guide to [moving from Zapier or Make to n8n](migrate-zapier-make-to-n8n), and the differences between the two CRMs are in [Attio vs HubSpot for automation](attio-vs-hubspot-automation).",
          },
        ],
      },
      {
        heading: "Result",
        blocks: [
          {
            type: "p",
            text: "On 10 August 2026 the first real production call ran end to end: both notes, the call and the transcript, were written to the deal in Attio. Everything was live before Relay.app's deadline, and the agency partner left a 5-star review on Upwork.",
          },
        ],
      },
    ],
    help: [
      {
        type: "p",
        text: "Logging replies, calls and meetings to the right deal is the [CRM Integration package](site:crm), and AI classification of replies is the [Lead Capture & Scoring package](site:lead), both at a fixed price. Migrations like this one are scoped as Custom Automation.",
      },
    ],
    service: "crm",
    published: "2026-12-06",
  },
  {
    slug: "fulfilment-center-dashboard",
    title: "Case study: fulfilment dashboard on n8n and Supabase",
    description:
      "A fulfilment center tracked and managed its order flow by hand with 5 people. With an n8n backend, the ChannelDock API and Supabase, it now takes 1 person.",
    navLabel: "Fulfilment center dashboard",
    h1: "Fulfilment center dashboard: order flow managed by 1 person instead of 5",
    intro:
      "A fulfilment center tracked and managed its order flow by hand, with 5 people on the job. I built an n8n backend that pulls data from the ChannelDock API into Supabase, and a dashboard that shows how each seller performs and how each warehouse employee handles packages. Tracking and managing the order flow now takes 1 person.",
    facts: [
      { label: "Client", value: "A fulfilment center" },
      { label: "Before", value: "Order flow tracked and managed by hand by 5 people" },
      { label: "Result", value: "Order flow tracked and managed by 1 person" },
      { label: "Stack", value: "ChannelDock API, n8n, Supabase" },
    ],
    sections: [
      {
        heading: "The situation",
        blocks: [
          {
            type: "p",
            text: "Order flow at the fulfilment center was tracked and managed by hand. Five people did that work.",
          },
        ],
      },
      {
        heading: "What I built",
        blocks: [
          { type: "p", text: "Three parts, each with one job:" },
          {
            type: "ul",
            items: [
              "An n8n backend that pulls data from the ChannelDock API.",
              "A Supabase database that stores it.",
              "A dashboard that shows how each seller performs and how each warehouse employee handles packages.",
            ],
          },
          {
            type: "p",
            text: "It follows the same idea as [automated reporting](automated-support-reporting): the numbers come from the tools' APIs, not from people copying them by hand.",
          },
        ],
      },
      {
        heading: "Follow-up: seller forecasts",
        blocks: [
          {
            type: "p",
            text: "Follow-up work added a seller forecast: sellers submit their shipment forecasts by Seller ID.",
          },
        ],
      },
      {
        heading: "Result",
        blocks: [{ type: "p", text: "Order flow tracking and management went from 5 people to 1." }],
      },
    ],
    help: [
      {
        type: "p",
        text: "A build like this, on the APIs of the tools you already use, is scoped as [Custom Automation](site:support) at a fixed price.",
      },
    ],
    service: "support",
    published: "2026-12-06",
  },
];

export const caseStudyBySlug = (slug: string | undefined) => CASE_STUDIES.find((c) => c.slug === slug);
