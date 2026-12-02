import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: t.en.homeTitle, description: t.en.homeDescription, de: "/", en: "/en/" });
export default function Page() { return <HomePage lang="en" />; }
