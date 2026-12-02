import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "de", title: t.de.homeTitle, description: t.de.homeDescription, key: "home" });
export default function Page() { return <HomePage lang="de" />; }
