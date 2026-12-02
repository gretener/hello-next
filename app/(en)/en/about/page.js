import { AboutPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: t.en.aboutTitle, description: t.en.aboutDescription, de: "/ueber-mich/", en: "/en/about/" });
export default function Page() { return <AboutPage lang="en" />; }
