// Server entry used only at build time (scripts/prerender.mjs) to turn every language's pages into static HTML.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";
import { PAGE_FILES, pages as lazyPages, routeFor } from "./route-loading";
import { SITE_URL, loadPageIndex } from "./content";
import { englishPage, pageByKey, pagesByLocale, rawPagesByLocale } from "./content/all";
import { contentModuleFile, seedPages } from "./content/load";
import type { Locale, TranslatedPage } from "./content/types";
import { format } from "./i18n";
import { dictionaries } from "./i18n/all";
import { CURRENCY, HOME_PACKAGES, PACKAGES, formatMoney, packageById, planIndex } from "./lib/pricing";
import { TOOL_IDS, TOOL_UPDATED, toolPath, toolsPath, type ToolId } from "./tools/registry";
import { BLOG_PATH, DEFAULT_LOCALE, LOCALES, guidesIndexed, localeInfo, localePath } from "./i18n/config";
import { sitePagesByLocale } from "./content/site/all";
import { sitePagesFile } from "./content/site";
import { SERVICE_CONFIG } from "./content/site/config";
import { SITE_PAGE_IDS, sitePagePath, type SitePageId } from "./content/site/slugs";
import type { ServiceId } from "./content/site/types";
import { withPrices } from "./content/prices";
import { CASE_STUDIES, CASE_STUDY_INDEX } from "./content/caseStudies";
import { CASE_STUDIES_PATH, caseStudyPath } from "./content/caseStudyPaths";
import { INSTAGRAM_URL, UPWORK_PROFILE } from "./lib/links";

export { contentProblems } from "./content/validate";

export interface PrerenderRoute {
  path: string; // URL path, e.g. "/de/zendesk-automatisierung"
  file: string; // output file relative to dist/
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  jsonLd: object[];
  alternates: { hreflang: string; href: string }[];
  noindex?: boolean; // kept out of Google's index and the sitemap (see INDEXED_GUIDE_LOCALES)
  lastmod?: string;
  ogType: "website" | "article";
  changefreq: "weekly" | "monthly"; // sitemap hints
  priority: string;
  modules: string[]; // source files the page loads on top of the main script, for <link rel="modulepreload">
}

const url = (path: string) => `${SITE_URL}${path}`;
const fileFor = (locale: Locale, name: string) => (locale === DEFAULT_LOCALE ? name : `${locale}/${name}`);

const withXDefault = (alternates: { hreflang: string; href: string }[]) => {
  const en = alternates.find((a) => a.hreflang === DEFAULT_LOCALE);
  return en ? [...alternates, { hreflang: "x-default", href: en.href }] : alternates;
};

// hreflang for the blog and its guides: only the languages whose guides are indexed, since a noindexed page
// can't be a search alternate. A page that is noindexed itself, or left with one language, gets none.
const guideAlternates = (locale: Locale, alternates: { hreflang: string; href: string }[]) => {
  const indexed = alternates.filter((a) => guidesIndexed(a.hreflang as Locale));
  return guidesIndexed(locale) && indexed.length > 1 ? withXDefault(indexed) : [];
};

// ProfessionalService is already an Organization in schema.org, but saying so outright lets parsers
// that don't follow the type hierarchy (E-E-A-T and AI-search checkers) recognise the publisher.
const business = { "@type": ["Organization", "ProfessionalService"], "@id": `${SITE_URL}/#business`, name: "TascaLab", url: `${SITE_URL}/` };
// The publisher as every page names it: the logo and profiles travel with each reference, like the author's
// sameAs, so a checker reading one article sees them without following @id to the homepage.
const publisher = { ...business, logo: `${SITE_URL}/icon-512.png`, sameAs: [UPWORK_PROFILE, INSTAGRAM_URL] };
// The founder's page is the About page; every byline and author reference points there. sameAs travels
// with every reference (the homepage's `founder`, each article's `author`), not only the full Person.
const author = {
  "@type": "Person",
  "@id": `${SITE_URL}/#founder`,
  name: "Roman Zakharenko",
  url: `${SITE_URL}${sitePagePath(DEFAULT_LOCALE, "about")}`,
  sameAs: [UPWORK_PROFILE],
};

const KNOWS_ABOUT = [
  "Lead automation",
  "CRM automation",
  "Customer support automation",
  "HubSpot",
  "Attio",
  "Zendesk",
  "Freshdesk",
  "Jira Service Management",
  "Intercom",
  "Slack",
  "n8n",
  "Make",
  "AI chatbots",
  "Voice bots",
];

// The author as each article and case study names it: the role and topics too, not only the name and profiles.
const credentialedAuthor = (locale: Locale) => ({
  ...author,
  jobTitle: dictionaries[locale].whyMe.role,
  worksFor: { "@id": business["@id"] },
  knowsAbout: KNOWS_ABOUT,
});

// The founder in full, on every homepage: who writes the articles and builds the work.
const founder = (locale: Locale) => ({
  "@context": "https://schema.org",
  ...credentialedAuthor(locale),
  description: sitePagesByLocale[locale].about.description,
});

// Files each kind of page loads, so the pre-rendered HTML can ask for them right away.
const languageModules = (locale: Locale) => [`src/i18n/${locale}.ts`, `src/content/generated/pages-${locale}.json`];
const modulesFor = (path: string, page?: TranslatedPage) => {
  const route = routeFor(path);
  return [
    ...languageModules(route.locale),
    ...(route.page ? [PAGE_FILES[route.page]] : []),
    ...(page ? [contentModuleFile(route.locale, page.category)] : []),
  ];
};

const homeJsonLd = (locale: Locale): object[] => {
  const t = dictionaries[locale];
  const priceCurrency = CURRENCY[locale];
  const lowest = Math.min(...PACKAGES.map((p) => p.prices[priceCurrency]));
  return [
    {
      "@context": "https://schema.org",
      ...publisher,
      image: `${SITE_URL}/og-image.png`,
      description: t.meta.homeDescription,
      priceRange: format(t.pricing.from, { price: formatMoney(locale, lowest) }),
      areaServed: "Worldwide",
      founder: author,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.services.title,
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t.pricing.healthCheck.title, description: t.pricing.healthCheck.text },
            price: 0,
            priceCurrency,
          },
          ...HOME_PACKAGES.map((id) => {
            const pkg = packageById(id);
            const plan = t.pricing.plans[planIndex(id)];
            const amount = pkg.prices[priceCurrency];
            return {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: plan.name, description: plan.description },
              ...(pkg.isMinimum
                ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency, minPrice: amount } }
                : { price: amount, priceCurrency }),
            };
          }),
        ],
      },
    },
    founder(locale),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "TascaLab",
      publisher: { "@id": business["@id"] },
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: t.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
};

const pageJsonLd = (locale: Locale, page: TranslatedPage): object[] => {
  const t = dictionaries[locale];
  const path = localePath(locale, page.slug);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      inLanguage: locale,
      url: url(path),
      mainEntityOfPage: url(path),
      datePublished: englishPage(page.key)?.published ?? page.updated,
      dateModified: page.updated,
      author: credentialedAuthor(locale),
      publisher,
      image: `${SITE_URL}/og-image.png`,
      about: page.primaryKeyword,
      citation: page.sources.map((s) => s.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.seo.home, item: url(localePath(locale)) },
        {
          "@type": "ListItem",
          position: 2,
          name: t.categories[page.category].label,
          item: `${url(localePath(locale, BLOG_PATH))}#${page.category}`,
        },
        { "@type": "ListItem", position: 3, name: page.navLabel, item: url(path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
};

const toolJsonLd = (locale: Locale, id: ToolId): object[] => {
  const t = dictionaries[locale];
  const tool = t.tools[id];
  const path = toolPath(locale, id);
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.h1,
      description: tool.metaDescription,
      url: url(path),
      inLanguage: locale,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: CURRENCY[locale] },
      dateModified: TOOL_UPDATED[id],
      publisher,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.seo.home, item: url(localePath(locale)) },
        { "@type": "ListItem", position: 2, name: t.tools.menu, item: url(toolsPath(locale)) },
        { "@type": "ListItem", position: 3, name: tool.navLabel, item: url(path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: tool.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
};

// A service page: the Service with its packages as offers, its breadcrumb and its FAQs.
const serviceJsonLd = (locale: Locale, id: ServiceId): object[] => {
  const t = dictionaries[locale];
  const content = withPrices(sitePagesByLocale[locale].services[id], locale);
  const path = sitePagePath(locale, id);
  const priceCurrency = CURRENCY[locale];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url(path)}#service`,
      name: content.h1,
      serviceType: content.navLabel,
      description: content.description,
      url: url(path),
      provider: { "@id": business["@id"] },
      areaServed: "Worldwide",
      offers: SERVICE_CONFIG[id].packages.map((pkgId) => {
        const index = PACKAGES.findIndex((p) => p.id === pkgId);
        const pkg = PACKAGES[index];
        const amount = pkg.prices[priceCurrency];
        return {
          "@type": "Offer",
          name: t.pricing.plans[index].name,
          description: t.pricing.plans[index].description,
          ...(pkg.isMinimum
            ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency, minPrice: amount } }
            : { price: amount, priceCurrency }),
        };
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.seo.home, item: url(localePath(locale)) },
        { "@type": "ListItem", position: 2, name: content.navLabel, item: url(path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: content.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
};

// The About page: a profile page about the founder.
const aboutJsonLd = (locale: Locale): object[] => {
  const t = dictionaries[locale];
  const content = sitePagesByLocale[locale].about;
  const path = sitePagePath(locale, "about");
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: url(path),
      name: content.title,
      inLanguage: locale,
      mainEntity: { ...founder(locale), "@context": undefined },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.seo.home, item: url(localePath(locale)) },
        { "@type": "ListItem", position: 2, name: content.navLabel, item: url(path) },
      ],
    },
  ];
};

const latest = (locale: Locale) => pagesByLocale[locale].map((p) => p.updated).sort().at(-1);

export const routes: PrerenderRoute[] = LOCALES.flatMap(({ code: locale }) => {
  const t = dictionaries[locale];
  const info = localeInfo(locale);
  const base = { locale, htmlLang: locale, ogLocale: info.ogLocale };

  const home: PrerenderRoute = {
    ...base,
    path: localePath(locale),
    file: fileFor(locale, "index.html"),
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    jsonLd: homeJsonLd(locale),
    alternates: withXDefault(LOCALES.map((l) => ({ hreflang: l.code, href: url(localePath(l.code)) }))),
    ogType: "website",
    changefreq: "weekly",
    priority: "1.0",
    modules: modulesFor(localePath(locale)),
  };

  const blog: PrerenderRoute = {
    ...base,
    path: localePath(locale, BLOG_PATH),
    file: fileFor(locale, `${BLOG_PATH}.html`),
    title: t.blog.metaTitle,
    description: t.blog.metaDescription,
    lastmod: latest(locale),
    ogType: "website",
    changefreq: "weekly",
    priority: "0.8",
    modules: modulesFor(localePath(locale, BLOG_PATH)),
    noindex: !guidesIndexed(locale),
    alternates: guideAlternates(
      locale,
      LOCALES.map((l) => ({ hreflang: l.code, href: url(localePath(l.code, BLOG_PATH)) })),
    ),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t.blog.title,
        inLanguage: locale,
        url: url(localePath(locale, BLOG_PATH)),
        publisher,
        hasPart: pagesByLocale[locale].map((p) => ({
          "@type": "Article",
          headline: p.h1,
          url: url(localePath(locale, p.slug)),
        })),
      },
    ],
  };

  const pages: PrerenderRoute[] = pagesByLocale[locale].map((page) => ({
    ...base,
    path: localePath(locale, page.slug),
    file: fileFor(locale, `${page.slug}.html`),
    title: page.title,
    description: page.description,
    lastmod: page.updated,
    ogType: "article",
    changefreq: "monthly",
    priority: "0.7",
    modules: modulesFor(localePath(locale, page.slug), page),
    jsonLd: pageJsonLd(locale, page),
    noindex: !guidesIndexed(locale),
    alternates: guideAlternates(
      locale,
      LOCALES.flatMap((l) => {
        const translated = pageByKey(l.code, page.key);
        return translated ? [{ hreflang: l.code, href: url(localePath(l.code, translated.slug)) }] : [];
      }),
    ),
  }));

  const toolsHub: PrerenderRoute = {
    ...base,
    path: toolsPath(locale),
    file: fileFor(locale, `${t.tools.hub.slug}/index.html`),
    title: t.tools.hub.metaTitle,
    description: t.tools.hub.metaDescription,
    lastmod: Object.values(TOOL_UPDATED).sort().at(-1),
    ogType: "website",
    changefreq: "weekly",
    priority: "0.8",
    modules: modulesFor(toolsPath(locale)),
    alternates: withXDefault(LOCALES.map((l) => ({ hreflang: l.code, href: url(toolsPath(l.code)) }))),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t.tools.hub.title,
        inLanguage: locale,
        url: url(toolsPath(locale)),
        publisher,
        hasPart: TOOL_IDS.map((id) => ({ "@type": "WebApplication", name: t.tools[id].h1, url: url(toolPath(locale, id)) })),
      },
    ],
  };

  const tools: PrerenderRoute[] = TOOL_IDS.map((id) => ({
    ...base,
    path: toolPath(locale, id),
    file: fileFor(locale, `${t.tools.hub.slug}/${t.tools[id].slug}.html`),
    title: t.tools[id].metaTitle,
    description: t.tools[id].metaDescription,
    lastmod: TOOL_UPDATED[id],
    ogType: "website",
    changefreq: "monthly",
    priority: "0.8",
    modules: modulesFor(toolPath(locale, id)),
    jsonLd: toolJsonLd(locale, id),
    alternates: withXDefault(LOCALES.map((l) => ({ hreflang: l.code, href: url(toolPath(l.code, id)) }))),
  }));

  const sitePageRoutes: PrerenderRoute[] = SITE_PAGE_IDS.map((id: SitePageId) => {
    const content = id === "about" ? sitePagesByLocale[locale].about : sitePagesByLocale[locale].services[id];
    const path = sitePagePath(locale, id);
    return {
      ...base,
      path,
      file: fileFor(locale, `${path.split("/").at(-1)}.html`),
      title: content.title,
      description: content.description,
      ogType: "website",
      changefreq: "monthly",
      priority: id === "about" ? "0.6" : "0.9",
      modules: [...modulesFor(path), sitePagesFile(locale)],
      jsonLd: id === "about" ? aboutJsonLd(locale) : serviceJsonLd(locale, id),
      alternates: withXDefault(LOCALES.map((l) => ({ hreflang: l.code, href: url(sitePagePath(l.code, id)) }))),
    };
  });

  return [home, ...sitePageRoutes, blog, toolsHub, ...tools, ...pages];
});

// Privacy and Terms are English only; pre-rendering them gives each its own canonical URL and title.
for (const [path, title, description] of [
  [
    "/privacy",
    "Privacy Policy | TascaLab",
    "How TascaLab handles personal data: the booking form, cookies and analytics, the services that process it, how long it is kept and your GDPR rights.",
  ],
  [
    "/terms",
    "Terms & Conditions | TascaLab",
    "TascaLab terms and conditions: the terms that apply when you use the tascalab.com website and book or buy lead, CRM or support automation services.",
  ],
] as const) {
  routes.push({
    path,
    file: `${path.slice(1)}.html`,
    locale: DEFAULT_LOCALE,
    htmlLang: DEFAULT_LOCALE,
    ogLocale: localeInfo(DEFAULT_LOCALE).ogLocale,
    title,
    description,
    jsonLd: [],
    alternates: [],
    ogType: "website",
    changefreq: "monthly",
    priority: "0.3",
    modules: modulesFor(path),
  });
}

// Case studies are English only: the list at /case-studies/ (a folder page, like /tools/) and one page each.
{
  const en = { locale: DEFAULT_LOCALE, htmlLang: DEFAULT_LOCALE, ogLocale: localeInfo(DEFAULT_LOCALE).ogLocale };
  const home = dictionaries[DEFAULT_LOCALE].seo.home;
  const indexPath = caseStudyPath();
  routes.push({
    ...en,
    path: indexPath,
    file: `${CASE_STUDIES_PATH}/index.html`,
    title: CASE_STUDY_INDEX.title,
    description: CASE_STUDY_INDEX.description,
    lastmod: CASE_STUDIES.map((c) => c.published).sort().at(-1),
    ogType: "website",
    changefreq: "monthly",
    priority: "0.7",
    modules: modulesFor(indexPath),
    alternates: [],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: CASE_STUDY_INDEX.h1,
        inLanguage: DEFAULT_LOCALE,
        url: url(indexPath),
        publisher,
        hasPart: CASE_STUDIES.map((c) => ({ "@type": "Article", headline: c.h1, url: url(caseStudyPath(c.slug)) })),
      },
    ],
  });
  for (const study of CASE_STUDIES) {
    const path = caseStudyPath(study.slug);
    routes.push({
      ...en,
      path,
      file: `${CASE_STUDIES_PATH}/${study.slug}.html`,
      title: study.title,
      description: study.description,
      lastmod: study.published,
      ogType: "article",
      changefreq: "monthly",
      priority: "0.7",
      modules: modulesFor(path),
      alternates: [],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.h1,
          description: study.description,
          inLanguage: DEFAULT_LOCALE,
          url: url(path),
          mainEntityOfPage: url(path),
          datePublished: study.published,
          dateModified: study.published,
          author: credentialedAuthor(DEFAULT_LOCALE),
          publisher,
          image: `${SITE_URL}/og-image.png`,
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: home, item: url(localePath(DEFAULT_LOCALE)) },
            { "@type": "ListItem", position: 2, name: CASE_STUDY_INDEX.navLabel, item: url(indexPath) },
            { "@type": "ListItem", position: 3, name: study.navLabel, item: url(path) },
          ],
        },
      ],
    });
  }
}

// One "page not found" page per language. The server sends it with a 404 status; it is not in the sitemap.
export const notFoundPages = LOCALES.map(({ code: locale }) => ({
  modules: languageModules(locale),
  path: localePath(locale, "404"),
  file: fileFor(locale, "404.html"),
  htmlLang: locale,
  ogLocale: localeInfo(locale).ogLocale,
  title: `${dictionaries[locale].notFound.title} | TascaLab`,
  description: dictionaries[locale].notFound.text,
}));

// Call once before render(): loads every page component and language index, and hands the article text
// (already in memory here) to the loader, so rendering never waits on anything.
export const prepare = async () => {
  for (const { code } of LOCALES) seedPages(code, rawPagesByLocale[code]);
  await Promise.all([
    ...LOCALES.map(({ code }) => loadPageIndex(code)),
    ...Object.values(lazyPages).map((page) => page.preload()),
  ]);
};

// The same tree the browser renders (App.tsx), so it can hydrate this HTML without rebuilding it.
export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <AppContent />
    </StaticRouter>,
  );
