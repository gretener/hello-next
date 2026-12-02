import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/content";

export const metadata = pageMeta({ lang: "en", title: t.en.homeTitle, description: t.en.homeDescription, key: "home" });
export default function Page() { return <HomePage lang="en" />; }
