import Link from "next/link";
import { site, t, paths } from "@/lib/content";

// Header and footer shared by every page.
// `other` is the address of the same page in the other language.
export function Header({ lang, other, current }) {
  const s = t[lang];
  const p = paths[lang];
  const cls = (key) => (current === key ? "active" : undefined);
  return (
    <header className="header wrap">
      <Link href={p.home} className="brand">
        <span className="brand-name">{site.name}</span>
        <span className="mono small">{s.tagline}</span>
      </Link>
      <nav aria-label={lang === "de" ? "Hauptnavigation" : "Main navigation"} className="nav">
        <Link href={p.projects} className={cls("projects")}>{s.nav.projects}</Link>
        <Link href={`${p.home}#leistungen`}>{s.nav.services}</Link>
        <Link href={p.about} className={cls("about")}>{s.nav.about}</Link>
        <Link href={`${p.about}#kontakt`}>{s.nav.contact}</Link>
        <Link href={other} hrefLang={lang === "de" ? "en" : "de-CH"} className="mono lang" aria-label={s.switchLabel}>
          {s.switchTo}
        </Link>
      </nav>
    </header>
  );
}

export function Footer({ lang }) {
  const s = t[lang];
  const p = paths[lang];
  return (
    <footer className="footer wrap mono">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>{s.tagline} · {lang === "de" ? "Schweiz" : "Switzerland"}</span>
      <span>
        <Link href={p.imprint}>{s.imprint}</Link> · <Link href={p.privacy}>{s.privacy}</Link>
      </span>
    </footer>
  );
}

export function ContactBand({ lang, heading }) {
  const s = t[lang];
  return (
    <section className="band wrap">
      <h2 className="band-title">{heading ?? s.ctaBand}</h2>
      <div className="band-contact">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(s.mailSubject)}`}>{site.email}</a>
        <a href={`tel:${site.phoneLink}`}>{site.phone}</a>
      </div>
    </section>
  );
}

// Structured data: a hidden description of the business that
// Google uses for rich search results.
export function BusinessData({ lang }) {
  const s = t[lang];
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.name} – ${s.tagline}`,
    url: site.url + paths[lang].home,
    email: site.email,
    telephone: site.phone,
    description: s.homeDescription,
    areaServed: { "@type": "Country", name: lang === "de" ? "Schweiz" : "Switzerland" },
    knowsLanguage: ["de", "en", "fr"],
    founder: {
      "@type": "Person",
      name: site.name,
      jobTitle: lang === "de" ? "Architekturfotograf" : "Architectural Photographer",
      alumniOf: "Art Institute of Boston at Lesley University",
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
