import { ProjectsPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "de", title: t.de.projectsTitle, description: t.de.projectsDescription, de: "/projekte/", en: "/en/projects/" });
export default function Page() { return <ProjectsPage lang="de" />; }
