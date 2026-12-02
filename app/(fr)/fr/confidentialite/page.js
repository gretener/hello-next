import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "fr", title: `${t.fr.privacy} – Ivo Gretener`, description: t.fr.privacy, key: "privacy", index: false });
export default function Page() { return <LegalPage lang="fr" kind="privacy" />; }
