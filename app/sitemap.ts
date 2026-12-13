import type { MetadataRoute } from "next";
import { courses, universities } from "@/data/catalog";
import { destinations, resources } from "@/data/guides";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/universities", "/courses", "/study-india", "/study-abroad", "/mbbs-abroad", "/scholarships",
    "/resources", "/counselling", "/services", "/about", "/contact", "/faqs", "/privacy-policy", "/terms",
    ...universities.map(({ slug }) => `/universities/${slug}`),
    ...courses.map(({ slug }) => `/courses/${slug}`),
    ...destinations.map(({ slug }) => `/study-abroad/${slug}`),
    ...resources.map(({ slug }) => `/resources/${slug}`),
  ].map((path) => ({ url: `${origin}${path}` }));
}
