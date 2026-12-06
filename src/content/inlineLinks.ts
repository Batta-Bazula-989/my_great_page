// Links inside article text, written as [anchor text](target) in a paragraph, list item, note or table body cell.
// The target is one of:
//   - an English article slug, e.g. [routing rules](ticket-routing-automation)
//   - "tool:<id>" for a calculator, e.g. [business hours](tool:sla)
//   - "site:<id>" for the About page or a service page: site:about, site:lead, site:crm, site:support
//   - "case:<slug>" for a case study (English only, so every language links to the English page)
// Every language resolves the target to its own URL, the same way section links do. The content checks
// (validate.ts) fail the build on a target that doesn't exist, and on link syntax outside these blocks.
import type { Block } from "./types";

const LINK = /\[([^\]\n]+)\]\(([A-Za-z0-9:-]+)\)/g;

export type InlinePart = string | { text: string; target: string };

// "See [routing rules](ticket-routing-automation)." → ["See ", { text: "routing rules", target: "…" }, "."]
export const splitInlineLinks = (text: string): InlinePart[] => {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push({ text: m[1], target: m[2] });
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

// The text a reader sees: link syntax replaced by its anchor text.
export const stripInlineLinks = (text: string) => text.replace(LINK, "$1");

export const inlineLinkTargets = (text: string) => [...text.matchAll(LINK)].map((m) => m[2]);

// Link syntax the renderer wouldn't turn into a link, such as a typo in the brackets: it would show as "](".
export const hasBrokenLinkSyntax = (text: string) => stripInlineLinks(text).includes("](");

// The strings in a block that can hold links. A table's caption and header row can't.
export const linkableStrings = (b: Block): string[] => {
  switch (b.type) {
    case "ul":
    case "ol":
      return b.items;
    case "table":
      return b.rows.flat();
    default:
      return [b.text];
  }
};
