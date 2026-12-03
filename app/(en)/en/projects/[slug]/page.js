import { ProjectPage } from "@/components/Pages";
import { projectMeta } from "@/lib/seo";
import { projects } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return projectMeta("en", slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="en" slug={slug} />;
}
