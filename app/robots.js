import { site } from "@/lib/content";

export const dynamic = "force-static";

// Tells search engines what they may read, and where the sitemap is.
export default function robots() {
  return {
    rules: site.readyForGoogle ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
