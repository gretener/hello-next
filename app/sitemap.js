import { site, projects, alts, hreflang } from "@/lib/content";

export const dynamic = "force-static";

// The list of all pages, which Google reads to find the whole site.
export default function sitemap() {
  if (!site.readyForGoogle) return [];
  const pages = [alts("home"), alts("projects"), alts("about"), ...projects.map((p) => alts("project", p.slug))];
  return pages.flatMap((a) =>
    Object.values(a).map((url) => ({
      url: site.url + url,
      alternates: { languages: Object.fromEntries(Object.entries(a).map(([l, p]) => [hreflang[l], site.url + p])) },
    }))
  );
}
