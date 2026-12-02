import { ProjectPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { projects, paths, site } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  const cover = p.photos[0]?.file ? site.url + "/fotos/" + p.slug + "/" + p.photos[0].file : undefined;
  return pageMeta({
    lang: "de",
    title: `${[p.name, p.architect].filter(Boolean).join(" – ")} | Architekturfotografie Ivo Gretener`,
    description: `${[p.name, p.architect].filter(Boolean).join(", ")}, ${p.location.de}. ${p.text.de}`.slice(0, 160),
    de: paths.de.project(slug), en: paths.en.project(slug), image: cover,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="de" slug={slug} />;
}
