import { courses } from "@/data/courses";

export const educationLevels = ["Class 10 or earlier", "Class 11–12", "Diploma", "Undergraduate", "Postgraduate", "Other"];
export const preferredCourses = [...courses.map(({ name }) => name), "Undecided", "Other programme"];
