import { ProjectsPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "fr", title: t.fr.projectsTitle, description: t.fr.projectsDescription, key: "projects" });
export default function Page() { return <ProjectsPage lang="fr" />; }
