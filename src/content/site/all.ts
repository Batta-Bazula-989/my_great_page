// Every language's About and service page text at once, for build-time code (pre-renderer, content checks).
// Browser code loads one language at a time through ./index.ts instead.
import type { Locale } from "../types";
import type { SitePages } from "./types";
import en from "./en";
import de from "./de";
import fr from "./fr";
import es from "./es";
import it from "./it";
import nl from "./nl";
import pl from "./pl";
import sv from "./sv";
import { registerSitePages } from "./index";

export const sitePagesByLocale: Record<Locale, SitePages> = { en, de, fr, es, it, nl, pl, sv };

registerSitePages(sitePagesByLocale);
