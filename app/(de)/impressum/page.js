import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "de", title: `${t.de.imprint} – Ivo Gretener`, description: t.de.imprint, key: "imprint", index: false });
export default function Page() { return <LegalPage lang="de" kind="imprint" />; }
