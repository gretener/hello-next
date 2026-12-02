import { site } from "./content";

// Builds the information Google reads for each page:
// title, description, the address of the page in both languages
// (so Google knows they belong together) and preview data for
// links shared on LinkedIn, WhatsApp etc.
export function pageMeta({ lang, title, description, de, en, image }) {
  const url = site.url + (lang === "de" ? de : en);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "de-CH": site.url + de, en: site.url + en, "x-default": site.url + de },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: lang === "de" ? "de_CH" : "en_GB",
      type: "website",
      ...(image ? { images: [image] } : {}),
    },
    robots: site.readyForGoogle ? { index: true, follow: true } : { index: false, follow: false },
  };
}
