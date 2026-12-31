import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { CONSENT_OPEN_EVENT } from "@/lib/consent";
import { EMAIL } from "@/lib/links";

// Plain-language privacy policy. Describes only what this site actually does: the booking form (sent to
// Telegram through the site's server), Calendly for picking a time, Google Tag Manager with Google
// Analytics and Google Ads measurement, loaded only after Accept in the cookie bar, fonts from Google Fonts, and
// hosting on Railway behind Cloudflare. Update it whenever one of those changes.
const UPDATED = "31 December 2026";
const PHONE = "+380984709579";

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display text-xl font-semibold mb-3">{children}</h2>
);

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <div className="container px-4 py-20 max-w-3xl mx-auto">
        <Link to="/" className="inline-block mb-8 text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← Back to Home
        </Link>

        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-10 text-sm">Last updated: {UPDATED}</p>

        <div className="space-y-8 text-foreground/90 leading-relaxed">
          <section>
            <p>
              This policy explains what personal data tascalab.com collects, why, which services process it, how long it is
              kept and what rights you have. It covers this website and the free Health Check booking. Data I process for
              clients inside their own systems during a project is covered by our contract and, where needed, a data
              processing agreement, not by this policy.
            </p>
          </section>

          <section>
            <H2>Who is responsible</H2>
            <p>
              TascaLab is run by Roman Zakharenko, based in Hungary, who is the controller responsible for the personal data
              described here. You can reach me by email at{" "}
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">
                {EMAIL}
              </a>{" "}
              or by phone at {PHONE}.
            </p>
          </section>

          <section>
            <H2>When you book a Health Check</H2>
            <p className="mb-3">The booking form asks for:</p>
            <ul className="list-disc pl-5 space-y-2 text-foreground/80 mb-3">
              <li>your full name and work email address (required);</li>
              <li>your company name (optional);</li>
              <li>your preferred meeting method, and your phone number or Telegram username if you choose phone, WhatsApp or Telegram;</li>
              <li>the package or topic you asked about, if you booked from one, and the language of the page you used;</li>
              <li>
                the campaign parameters in the link that brought you to the site (utm_source, utm_medium, utm_campaign), if
                there were any.
              </li>
            </ul>
            <p className="mb-3">
              The form sends this to the site's server, which forwards it as a message to my Telegram account so I can arrange
              the call. The server's logs also record the email address of each booking request.
            </p>
            <p className="mb-3">
              If you choose Zoom or Google Meet, you then pick a time in my Calendly calendar; the link passes your name, email
              address and company name to Calendly so you don't have to type them again. The call itself takes place on the
              platform you chose.
            </p>
            <p>
              Purpose and legal basis: arranging and preparing the call and the written report you asked for, which are steps
              taken at your request before a possible contract (Article 6(1)(b) GDPR). The campaign parameters tell me which
              campaign brought you here (legitimate interest, Article 6(1)(f) GDPR).
            </p>
          </section>

          <section>
            <H2>When you contact me directly</H2>
            <p>
              If you email me or write to me on Telegram, WhatsApp or Upwork, I use your message and contact details to reply
              and, if we work together, to run the project (Article 6(1)(b) GDPR). Upwork, Telegram and WhatsApp process your
              messages under their own privacy policies.
            </p>
          </section>

          <section>
            <H2>Cookies, analytics and ad measurement</H2>
            <p className="mb-3">
              The site uses Google Tag Manager to load Google Analytics and Google Ads measurement tags. They help me understand
              how visitors find and use the site, and whether ads lead to bookings; a completed booking is recorded as a
              conversion event (meeting method and package only, not your name or contact details).
            </p>
            <p className="mb-3">
              Tag Manager and these tags load only after you click Accept in the cookie bar. Until then, or if you decline, none
              of them load and they send nothing to Google. If you withdraw your consent, the page reloads without them and their
              cookies are deleted. Legal basis: your consent (Article 6(1)(a) GDPR). You can change your choice at any time:
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
              className="rounded-full border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
            >
              Change cookie choice
            </button>
            <p className="mt-3">
              Your browser also stores a few small items that are needed for the site to work and are never sent to anyone: your
              cookie choice (in local storage) and, for the length of your visit, the campaign parameters above and a timestamp
              that prevents a reload loop after a site update (in session storage).
            </p>
          </section>

          <section>
            <H2>Hosting, security and fonts</H2>
            <p className="mb-3">
              Every request to the site passes through Cloudflare, which delivers the pages and protects the site against
              attacks, and the site runs on Railway. Both process technical data such as your IP address, browser details and
              the pages requested, and may keep it in short-lived logs. The site's fonts are loaded from Google Fonts, so your
              browser sends your IP address to Google when it loads them.
            </p>
            <p>Legal basis: my legitimate interest in a secure, working website (Article 6(1)(f) GDPR).</p>
          </section>

          <section>
            <H2>Who receives your data</H2>
            <ul className="list-disc pl-5 space-y-2 text-foreground/80">
              <li>Cloudflare (content delivery and security) and Railway (hosting): every visit.</li>
              <li>Google: every visit for fonts; Tag Manager, Analytics and Ads measurement only with your consent.</li>
              <li>Telegram: booking requests, and messages you send me there.</li>
              <li>Calendly, and Zoom or Google Meet: if you book a video call.</li>
            </ul>
            <p className="mt-3">
              I don't sell personal data, and I don't use it for automated decisions about you. Some of these providers process
              data outside the EU and EEA. Where they do, the transfer relies on an adequacy decision of the European Commission,
              such as the EU-US Data Privacy Framework for certified US companies, or on the Commission's standard contractual
              clauses.
            </p>
          </section>

          <section>
            <H2>How long data is kept</H2>
            <ul className="list-disc pl-5 space-y-2 text-foreground/80">
              <li>
                Booking requests and messages: as long as needed to arrange the call and follow up on it. If we work together,
                for the duration of the project, and invoices for as long as tax and accounting law requires.
              </li>
              <li>Analytics data: according to the retention settings of the Google Analytics property.</li>
              <li>Server and security logs: for the short periods the hosting and security providers keep them.</li>
            </ul>
          </section>

          <section>
            <H2>Your rights</H2>
            <p className="mb-3">
              Under the GDPR you can ask for access to your personal data, a copy of it, its correction or deletion, a
              restriction of its processing, or its transfer to you or another company. You can object to processing based on
              legitimate interest, and you can withdraw consent at any time without affecting what happened before. Write to me
              at the email address above; I'll answer within one month.
            </p>
            <p>
              You also have the right to complain to a data protection authority: in Hungary, the National Authority for Data
              Protection and Freedom of Information (NAIH), or the authority in the country where you live or work.
            </p>
          </section>

          <section>
            <H2>Children</H2>
            <p>This site is meant for businesses and is not directed at children.</p>
          </section>

          <section>
            <H2>Changes to this policy</H2>
            <p>
              When the site starts or stops using a service that processes personal data, I update this policy and the date at
              the top.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Privacy;
