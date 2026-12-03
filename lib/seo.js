import { site, alts, hreflang, projects, t } from "./content";

// Builds the information Google reads for each page: title, description,
// the address of the page in every language (so Google knows they belong
// together) and preview data for links shared on LinkedIn, WhatsApp etc.
// `key` and `slug` name the page, e.g. key "project", slug "haus-flawil".
const locales = { de: "de_CH", en: "en_GB", fr: "fr_CH" };

// Picture shown when a page without its own photo is shared (home, about …):
// the cover of the first project, in the smaller 1280 px version.
const cover = (p) => p.photos[0]?.file ? `${site.url}/fotos/${p.slug}/${p.photos[0].file.replace(/\.jpg$/i, "-1280.jpg")}` : undefined;
const defaultImage = cover(projects[0]);

export function pageMeta({ lang, title, description, key, slug, image = defaultImage, index = true }) {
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

// Title and description for a project page. Google shows about 60
// characters of a title, so the longest version that fits is used.
// The description is a complete sentence instead of cut-off text.
const words = {
  de: { by: "von", in: "in", shot: "fotografiert", lead: "Architekturfotografie von Ivo Gretener", for: "für" },
  en: { by: "by", in: "in", shot: "photographed", lead: "Architectural photography by Ivo Gretener", for: "for" },
  fr: { by: "de", in: "à", shot: "photographié en", lead: "Photographie d’architecture par Ivo Gretener", for: "pour" },
};

export function projectMeta(lang, slug) {
  const p = projects.find((x) => x.slug === slug);
  const w = words[lang];
  const tag = t[lang].tagline;
  const options = [`${p.name} – ${tag} Ivo Gretener`, `${p.name} – ${tag}`, `${p.name} | Ivo Gretener`];
  const title = options.find((o) => o.length <= 60) ?? p.name;
  const by = lang === "fr" && p.architect && /^[AEIOUÉH]/i.test(p.architect) ? " d’" : ` ${w.by} `;
  const who = p.architect ? `${by}${p.architect}` : p.client ? ` ${w.for} ${p.client}` : "";
  const sep = lang === "fr" ? " :" : ":";
  // Leave the place out when the project name already contains the town.
  const town = p.location.de.split(",")[0].split("-")[0].trim();
  const where = p.name.includes(town) ? "" : `, ${p.location[lang]}`;
  const description = `${w.lead}${sep} ${p.name}${who}${where}. ${p.use[lang]}, ${w.shot} ${p.shot[lang]}.`;
  return pageMeta({ lang, title, description, key: "project", slug, image: cover(p) });
}

// Hidden information for Google on each project page: a photo gallery
// by Ivo Gretener, showing a building, with architect, place and year.
export function projectLd(lang, slug) {
  const p = projects.find((x) => x.slug === slug);
  const me = { "@type": "Person", name: site.name, url: site.url };
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: p.name,
    url: site.url + alts("project", slug)[lang],
    inLanguage: lang,
    description: p.text[lang],
    creator: me,
    copyrightHolder: me,
    ...(p.shot ? { dateCreated: p.shot[lang].match(/\d{4}/g)?.pop() } : {}),
    about: {
      "@type": "Place",
      name: p.name,
      address: p.location[lang],
      ...(p.year ? { description: `${p.use[lang]}, ${p.year}` } : { description: p.use[lang] }),
    },
    ...(p.architect ? { mentions: { "@type": "Organization", name: p.architect, ...(p.architectUrl ? { url: p.architectUrl } : {}) } } : {}),
    image: p.photos.filter((ph) => ph.file).map((ph) => ({
      "@type": "ImageObject",
      contentUrl: `${site.url}/fotos/${p.slug}/${ph.file}`,
      caption: ph.alt?.[lang],
      width: ph.w,
      height: ph.h,
      creator: me,
      creditText: site.name,
      copyrightNotice: `© ${site.name}`,
    })),
  };
}
