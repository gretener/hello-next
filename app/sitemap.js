import { site, projects, paths } from "@/lib/content";

export const dynamic = "force-static";

// The list of all pages, which Google reads to find the whole site.
export default function sitemap() {
  if (!site.readyForGoogle) return [];
  const pairs = [
    [paths.de.home, paths.en.home],
    [paths.de.projects, paths.en.projects],
    [paths.de.about, paths.en.about],
    ...projects.map((p) => [paths.de.project(p.slug), paths.en.project(p.slug)]),
  ];
  return pairs.flatMap(([de, en]) =>
    [de, en].map((url) => ({
      url: site.url + url,
      alternates: { languages: { "de-CH": site.url + de, en: site.url + en } },
    }))
  );
}
