import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ lang: "en", title: "Imprint – Ivo Gretener", description: "Imprint", de: "/impressum/", en: "/en/imprint/" }), robots: { index: false, follow: true } };
export default function Page() { return <LegalPage lang="en" kind="imprint" />; }
