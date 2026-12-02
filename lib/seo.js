import { site, alts, hreflang } from "./content";

// Builds the information Google reads for each page: title, description,
// the address of the page in every language (so Google knows they belong
// together) and preview data for links shared on LinkedIn, WhatsApp etc.
// `key` and `slug` name the page, e.g. key "project", slug "haus-flawil".
const locales = { de: "de_CH", en: "en_GB", fr: "fr_CH" };

export function pageMeta({ lang, title, description, key, slug, image, index = true }) {
  const a = alts(key, slug);
  const url = site.url + a[lang];
  const languages = Object.fromEntries(Object.entries(a).map(([l, p]) => [hreflang[l], site.url + p]));
  languages["x-default"] = site.url + a.de;
  const indexable = site.readyForGoogle && index;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { title, description, url, siteName: site.name, locale: locales[lang], type: "website", ...(image ? { images: [image] } : {}) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  };
}
