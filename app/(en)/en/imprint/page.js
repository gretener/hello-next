import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: `${t.en.imprint} – Ivo Gretener`, description: t.en.imprint, key: "imprint", index: false });
export default function Page() { return <LegalPage lang="en" kind="imprint" />; }
