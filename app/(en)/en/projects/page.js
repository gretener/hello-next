import { ProjectsPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: t.en.projectsTitle, description: t.en.projectsDescription, de: "/projekte/", en: "/en/projects/" });
export default function Page() { return <ProjectsPage lang="en" />; }
