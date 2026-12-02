import { AboutPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "de", title: t.de.aboutTitle, description: t.de.aboutDescription, key: "about" });
export default function Page() { return <AboutPage lang="de" />; }
