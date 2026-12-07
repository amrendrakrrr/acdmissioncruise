import { courses, universities } from "@/data/catalog";
import { destinations } from "@/data/guides";

export const educationLevels = ["Class 10 or earlier", "Class 11–12", "Diploma", "Undergraduate", "Postgraduate", "Other"];
export const preferredCourses = [...courses.map(({ name }) => name), "Undecided", "Other programme"];
const leadSources = ["homepage", "website", "university-profile", "course-profile", "study-abroad", "study-india", "scholarships", "resources", "contact", "services", "mbbs-abroad", "chat"];

export function attribution(source: string, context: string) {
  if (!leadSources.includes(source)) return { source: "website", context: "" };
  const contexts = source === "university-profile" ? universities : source === "course-profile" ? courses : source === "study-abroad" ? destinations : [];
  return { source, context: contexts.some(({ slug }) => slug === context) ? context : "" };
}
