import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ lang: "en", title: "Privacy – Ivo Gretener", description: "Privacy", de: "/datenschutz/", en: "/en/privacy/" }), robots: { index: false, follow: true } };
export default function Page() { return <LegalPage lang="en" kind="privacy" />; }
