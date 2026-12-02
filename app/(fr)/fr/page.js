import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "fr", title: t.fr.homeTitle, description: t.fr.homeDescription, key: "home" });
export default function Page() { return <HomePage lang="fr" />; }
