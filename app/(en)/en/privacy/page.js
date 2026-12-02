import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: `${t.en.privacy} – Ivo Gretener`, description: t.en.privacy, key: "privacy", index: false });
export default function Page() { return <LegalPage lang="en" kind="privacy" />; }
