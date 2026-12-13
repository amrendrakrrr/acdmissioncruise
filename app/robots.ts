import type { MetadataRoute } from "next";
import { origin, preview } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return preview ? { rules: { userAgent: "*", disallow: "/" } } : {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin-disabled"] },
    sitemap: `${origin}/sitemap.xml`,
  };
}
