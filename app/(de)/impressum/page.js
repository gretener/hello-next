import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ lang: "de", title: "Impressum – Ivo Gretener", description: "Impressum", de: "/impressum/", en: "/en/imprint/" }), robots: { index: false, follow: true } };
export default function Page() { return <LegalPage lang="de" kind="imprint" />; }
