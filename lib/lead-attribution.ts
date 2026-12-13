import { courses, universityBySlug } from "@/data/catalog";
import { destinations } from "@/data/guides";

const leadSources = ["homepage", "website", "university-profile", "course-profile", "study-abroad", "study-india", "scholarships", "resources", "contact", "services", "mbbs-abroad", "chat"];

export function attribution(source: string, context: string) {
  if (!leadSources.includes(source)) return { source: "website", context: "" };
  if (source === "university-profile") return { source, context: universityBySlug(context) ? context : "" };
  const contexts = source === "course-profile" ? courses : source === "study-abroad" ? destinations : [];
  return { source, context: contexts.some(({ slug }) => slug === context) ? context : "" };
}
