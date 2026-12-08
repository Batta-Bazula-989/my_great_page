import { Link } from "react-router-dom";
import { useDict, useLocale } from "@/i18n";
import { sitePagePath } from "@/content/site/slugs";
import { MEASURE } from "./measure";

// Who wrote the guide, at the end of the article: name, role and a short background, linked to the About page.
// The bio (seo.authorBio) only repeats claims the About page makes.
const AuthorBox = () => {
  const t = useDict();
  const locale = useLocale();

  return (
    <section aria-labelledby="about-the-author" className="glass rounded-[28px] p-6 md:p-8">
      <h2 id="about-the-author" className="font-display text-xl font-bold mb-4">
        {t.seo.aboutAuthor}
      </h2>
      <div className="flex items-center gap-3.5">
        <span
          className="glass-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-primary"
          aria-hidden
        >
          RZ
        </span>
        <p className="text-sm text-muted-foreground">
          <Link
            to={sitePagePath(locale, "about")}
            rel="author"
            className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            Roman Zakharenko
          </Link>
          <span aria-hidden>{" · "}</span>
          <span>{t.whyMe.role}</span>
        </p>
      </div>
      <p className={`${MEASURE} mt-4 text-foreground/85 leading-relaxed text-pretty`}>{t.seo.authorBio}</p>
    </section>
  );
};

export default AuthorBox;
