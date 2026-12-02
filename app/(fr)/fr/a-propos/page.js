import { AboutPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "fr", title: t.fr.aboutTitle, description: t.fr.aboutDescription, key: "about" });
export default function Page() { return <AboutPage lang="fr" />; }
