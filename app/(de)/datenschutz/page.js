import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ lang: "de", title: "Datenschutz – Ivo Gretener", description: "Datenschutz", de: "/datenschutz/", en: "/en/privacy/" }), robots: { index: false, follow: true } };
export default function Page() { return <LegalPage lang="de" kind="privacy" />; }
