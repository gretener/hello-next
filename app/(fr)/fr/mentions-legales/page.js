import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "fr", title: `${t.fr.imprint} – Ivo Gretener`, description: t.fr.imprint, key: "imprint", index: false });
export default function Page() { return <LegalPage lang="fr" kind="imprint" />; }
