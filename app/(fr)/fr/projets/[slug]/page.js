import { ProjectPage } from "@/components/Pages";
import { projectMeta } from "@/lib/seo";
import { projects } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return projectMeta("fr", slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="fr" slug={slug} />;
}
