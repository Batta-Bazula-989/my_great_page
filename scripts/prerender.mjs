// Writes a static HTML file for every route in every language (dist/<slug>.html, dist/de/<slug>.html,
// dist/de/index.html, …) with its full content, its own <html lang>, title, description, canonical,
// hreflang alternates, social tags and JSON-LD, then regenerates the sitemap.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SITE_URL = "https://www.tascalab.com";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
// dist/index.html is rewritten below, so a second run would start from an already processed page.
if (template.includes('hreflang="x-default"')) {
  console.error("prerender: dist/index.html is already pre-rendered — run `npm run build` instead of re-running this script.");
  process.exit(1);
}
const { render, prepare, routes, notFoundPages, contentProblems } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

const problems = contentProblems();
if (problems.length) {
  console.error(`prerender: ${problems.length} content problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
await prepare();

// Each page loads a few files on top of the main script (its language's strings and page index, its page
// component, an article's text). <link rel="modulepreload"> lets the browser fetch them in parallel with
// the main script instead of after it. Vite's manifest maps source files to built files.
const manifest = JSON.parse(fs.readFileSync(path.join(dist, ".vite", "manifest.json"), "utf8"));
const missingModules = new Set();
const preloadTags = (modules) => {
  const files = new Set();
  const add = (key) => {
    const chunk = manifest[key];
    if (!chunk) return missingModules.add(key);
    if (files.has(chunk.file) || template.includes(`/${chunk.file}"`)) return;
    files.add(chunk.file);
    for (const imported of chunk.imports ?? []) add(imported);
  };
  modules.forEach(add);
  return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`).join("\n    ");
};

// Inline the site stylesheet (about 13 KB gzipped) so the first paint doesn't wait for a CSS request.
const cssLink = template.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/);
if (!cssLink) {
  console.error("prerender: could not find the stylesheet link in dist/index.html");
  process.exit(1);
}
const inlineCss = (html) =>
  html.replace(cssLink[0], () => `<style>${fs.readFileSync(path.join(dist, cssLink[1]), "utf8").replace(/<\/style/gi, "<\\/style")}</style>`);

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// JSON inside <script> must not be able to close the tag
const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const replaceOnce = (html, pattern, replacement, label) => {
  const found = typeof pattern === "string" ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
};

const meta = (html, attr, name, value) =>
  replaceOnce(
    html,
    new RegExp(`<meta ${attr}="${name}" content="[^"]*" />`),
    `<meta ${attr}="${name}" content="${escapeAttr(value)}" />`,
    `${attr}=${name}`,
  );

for (const route of routes) {
  const url = `${SITE_URL}${route.path}`;
  let html = template;

  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${route.htmlLang}">`, "<html lang>");
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(route.title)}</title>`, "<title>");
  html = meta(html, "name", "description", route.description);
  // Guides in languages no native speaker has reviewed yet (INDEXED_GUIDE_LOCALES): readable, not indexed.
  if (route.noindex) html = meta(html, "name", "robots", "noindex, follow");
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    [
      `<link rel="canonical" href="${url}" />`,
      ...route.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ].join("\n    "),
    "canonical",
  );
  html = meta(html, "property", "og:type", route.ogType);
  html = meta(html, "property", "og:locale", route.ogLocale);
  html = meta(html, "property", "og:url", url);
  html = meta(html, "property", "og:title", route.title);
  html = meta(html, "property", "og:description", route.description);
  html = meta(html, "name", "twitter:title", route.title);
  html = meta(html, "name", "twitter:description", route.description);
  html = replaceOnce(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    route.jsonLd.map((o) => `<script type="application/ld+json">${safeJson(o)}</script>`).join("\n    "),
    "JSON-LD",
  );

  // The real content replaces the <noscript> summary that the template keeps for the dev server.
  html = replaceOnce(html, /<noscript>\s*<h1>[\s\S]*?<\/noscript>\n?/, "", "noscript summary");
  html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${render(route.path)}</div>`, "#root");
  html = replaceOnce(html, "</head>", () => `  ${preloadTags(route.modules)}\n</head>`, "</head>");

  const out = path.join(dist, route.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, inlineCss(html));
}

// 404 pages: same shell, marked noindex, no canonical or language alternates, no structured data.
for (const page of notFoundPages) {
  let html = template;
  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${page.htmlLang}">`, "<html lang>");
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(page.title)}</title>`, "<title>");
  html = meta(html, "name", "description", page.description);
  html = meta(html, "name", "robots", "noindex, follow");
  html = replaceOnce(html, /\s*<link rel="canonical" href="[^"]*" \/>/, "", "canonical");
  html = meta(html, "property", "og:locale", page.ogLocale);
  html = replaceOnce(html, /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "", "JSON-LD");
  html = replaceOnce(html, /<noscript>\s*<h1>[\s\S]*?<\/noscript>\n?/, "", "noscript summary");
  html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${render(page.path)}</div>`, "#root");
  html = replaceOnce(html, "</head>", () => `  ${preloadTags(page.modules)}\n</head>`, "</head>");
  const out = path.join(dist, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, inlineCss(html));
}

// Sitemap: every indexable URL, each with its language alternates.
const urlEntry = ({ loc, lastmod, changefreq, priority, alternates = [] }) =>
  [
    "  <url>",
    `    <loc>${loc}</loc>`,
    ...alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");

const entries = routes.filter((r) => !r.noindex).map((r) => ({
  loc: `${SITE_URL}${r.path}`,
  lastmod: r.lastmod,
  changefreq: r.changefreq,
  priority: r.priority,
  alternates: r.alternates,
}));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(urlEntry).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
// Keep the committed copy in public/ in sync with the generated one.
fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);

// A source file with no built file of its own (merged into another chunk) just isn't preloaded, but say so.
if (missingModules.size) console.warn(`prerender: no built file to preload for ${[...missingModules].join(", ")}`);

console.log(
  `prerender: wrote ${routes.length} pages (${routes.length - entries.length} noindex), ${notFoundPages.length} 404 pages and sitemap.xml (${entries.length} URLs)`,
);
