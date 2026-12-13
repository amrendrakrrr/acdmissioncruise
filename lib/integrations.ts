import { preview } from "@/lib/site";

export const leadsAvailable = () => Boolean(process.env.DATABASE_URL && (!preview || process.env.AC_PREVIEW_DB_ISOLATED === "1"));
export const chatAvailable = () => Boolean(process.env.OPENAI_API_KEY && leadsAvailable());
