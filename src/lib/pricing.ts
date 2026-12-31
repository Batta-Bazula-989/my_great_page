// Single source of truth for package prices, in every currency the site shows.
// Non-USD prices were converted from USD at the ECB reference rates of 16 October 2026
// (1 EUR = 1.1253 USD = 4.37 PLN = 11.145 SEK) and rounded (EUR to 10, PLN to 50, SEK to 100).
import type { Locale } from "@/content/types";
import { dictionary, format } from "@/i18n";
import { localeInfo } from "@/i18n/config";

export type Currency = "USD" | "EUR" | "PLN" | "SEK";
export type PackageId =
  | "starter"
  | "standard"
  | "voice"
  | "routing"
  | "reports"
  | "custom"
  | "leadScoring"
  | "crmIntegration"
  | "supportAutomation";

export interface Package {
  id: PackageId;
  prices: Record<Currency, number>;
  // Custom work is scoped in the Health Check, so its price is a minimum.
  isMinimum?: boolean;
}

// Same order as `pricing.plans` in the dictionaries.
export const PACKAGES: Package[] = [
  { id: "starter", prices: { USD: 400, EUR: 360, PLN: 1550, SEK: 4000 } },
  { id: "voice", prices: { USD: 1350, EUR: 1200, PLN: 5250, SEK: 13400 } },
  { id: "standard", prices: { USD: 575, EUR: 510, PLN: 2250, SEK: 5700 } },
  { id: "routing", prices: { USD: 775, EUR: 690, PLN: 3000, SEK: 7700 } },
  { id: "reports", prices: { USD: 700, EUR: 620, PLN: 2700, SEK: 6900 } },
  { id: "custom", prices: { USD: 1200, EUR: 1070, PLN: 4650, SEK: 11900 }, isMinimum: true },
  { id: "leadScoring", prices: { USD: 700, EUR: 620, PLN: 2700, SEK: 6900 } },
  { id: "crmIntegration", prices: { USD: 900, EUR: 800, PLN: 3500, SEK: 8900 } },
  // One support-automation package shown on the homepage; the earlier per-bot packages
  // stay above because blog articles still quote their prices via {{price:<id>}} tokens.
  { id: "supportAutomation", prices: { USD: 400, EUR: 360, PLN: 1550, SEK: 4000 }, isMinimum: true },
];

// The packages the homepage shows (PricingSection). Its structured data lists these and no others.
export const HOME_PACKAGES: readonly PackageId[] = ["leadScoring", "crmIntegration", "supportAutomation", "custom"];

export const CURRENCY: Record<Locale, Currency> = {
  en: "USD",
  de: "EUR",
  fr: "EUR",
  es: "EUR",
  nl: "EUR",
  pl: "PLN",
  sv: "SEK",
};

export const packageById = (id: PackageId) => PACKAGES.find((p) => p.id === id)!;

// Position of a package in PACKAGES, which is also its position in the dictionaries' pricing.plans.
export const planIndex = (id: PackageId) => PACKAGES.findIndex((p) => p.id === id);

// ECB reference rates of 16 October 2026: units of each currency per 1 EUR.
export const ECB_RATES: Record<Currency, number> = { EUR: 1, USD: 1.1253, PLN: 4.37, SEK: 11.145 };
export const ECB_RATES_DATE = "2026-10-16";

export const convert = (amount: number, from: Currency, to: Currency) => (amount / ECB_RATES[from]) * ECB_RATES[to];

export const formatMoney = (locale: Locale, amount: number) =>
  new Intl.NumberFormat(localeInfo(locale).dateLocale, {
    style: "currency",
    currency: CURRENCY[locale],
    maximumFractionDigits: 0,
  }).format(amount);

// "$400", or "from $1,200" for packages priced as a minimum.
export const packagePrice = (locale: Locale, id: PackageId) => {
  const pkg = packageById(id);
  const amount = formatMoney(locale, pkg.prices[CURRENCY[locale]]);
  return pkg.isMinimum ? format(dictionary(locale).pricing.from, { price: amount }) : amount;
};

// Landing-page copy refers to prices as {{price:<id>}} so every language always shows the current price.
export const fillPrices = (text: string, locale: Locale) =>
  text.replace(/\{\{price:(\w+)\}\}/g, (token, id: string) =>
    PACKAGES.some((p) => p.id === id) ? packagePrice(locale, id as PackageId) : token,
  );
