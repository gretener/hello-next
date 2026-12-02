import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "de", title: `${t.de.privacy} – Ivo Gretener`, description: t.de.privacy, key: "privacy", index: false });
export default function Page() { return <LegalPage lang="de" kind="privacy" />; }
