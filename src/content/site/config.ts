// What each service page shows besides its own text, and which service page each article and tool
// points to. Links are English article slugs (every language resolves them to its own slug) or
// "tool:<id>" for a calculator.
import type { PackageId } from "@/lib/pricing";
import type { CategoryId } from "../types";
import type { ToolId } from "@/tools/ids";
import type { ServiceId } from "./types";
import type { CaseStudySlug } from "../caseStudyPaths";

export const MIGRATION_GUIDE = "migrate-zapier-make-to-n8n";
export const LEMLIST_GUIDE = "lemlist-hubspot-attio-reply-sync";

export interface ServiceConfig {
  packages: PackageId[]; // shown with price, what's included and running costs
  cases: number[]; // indexes into recentWork.cases
  guides: string[]; // "Guides for this work" list
  homeGuides: string[]; // the one or two guides linked from the homepage service card
}

export const SERVICE_CONFIG: Record<ServiceId, ServiceConfig> = {
  lead: {
    packages: ["leadScoring", "custom"],
    cases: [0, 1],
    guides: ["ai-lead-scoring", LEMLIST_GUIDE, "website-visitor-identification", "tool:leadScore", "attio-workflows-automation"],
    homeGuides: ["ai-lead-scoring", "website-visitor-identification"],
  },
  crm: {
    packages: ["crmIntegration", "custom"],
    cases: [0, 2],
    guides: [
      "attio-vs-hubspot-automation",
      LEMLIST_GUIDE,
      "attio-workflows-automation",
      "hubspot-zendesk-integration",
      MIGRATION_GUIDE,
      "n8n-vs-make-vs-zapier",
    ],
    homeGuides: ["attio-vs-hubspot-automation", MIGRATION_GUIDE],
  },
  support: {
    packages: ["supportAutomation", "custom"],
    cases: [],
    guides: [
      "what-is-customer-support-automation",
      "ai-chatbot-for-customer-support",
      "ticket-routing-automation",
      "automated-support-reporting",
      "ai-voice-bot-for-customer-service",
      "zendesk-automation",
      "tool:aiAgent",
      "tool:whatsapp",
      "tool:sla",
    ],
    homeGuides: ["what-is-customer-support-automation", "ai-chatbot-for-customer-support"],
  },
};

// Homepage "Recent work" cards: the order they appear in, as indexes into recentWork.cases.
export const HOME_CASES = [0, 3, 1, 2];

// The guide that explains each build, where there is one (same order as recentWork.cases).
export const RECENT_WORK_GUIDES: (string | undefined)[] = [
  LEMLIST_GUIDE,
  "website-visitor-identification",
  MIGRATION_GUIDE,
  undefined,
];

// The case study behind each "Recent work" card, where there is one (same order). Case studies are in
// English, so only the English homepage and service pages link them.
export const RECENT_WORK_CASE_STUDIES: (CaseStudySlug | undefined)[] = [
  "crm-call-meeting-reply-logging",
  undefined,
  "crm-call-meeting-reply-logging",
  "fulfilment-center-dashboard",
];

// The service page an article's "packages and prices" link leads to: by category, with exceptions.
const SERVICE_BY_CATEGORY: Record<CategoryId, ServiceId> = {
  services: "support",
  helpdesks: "support",
  channels: "support",
  basics: "support",
  guides: "support",
  crm: "crm",
};
const SERVICE_BY_PAGE: Record<string, ServiceId> = {
  "ai-lead-scoring": "lead",
  "website-visitor-identification": "lead",
  [LEMLIST_GUIDE]: "lead",
  "n8n-vs-make-vs-zapier": "crm",
  [MIGRATION_GUIDE]: "crm",
};
export const serviceForPage = (key: string, category: CategoryId): ServiceId =>
  SERVICE_BY_PAGE[key] ?? SERVICE_BY_CATEGORY[category];

export const SERVICE_FOR_TOOL: Record<ToolId, ServiceId> = {
  leadScore: "lead",
  aiAgent: "support",
  whatsapp: "support",
  sla: "support",
};
