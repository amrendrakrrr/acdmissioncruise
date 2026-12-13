import type { Metadata } from "next";

export const origin = "https://admissioncruise.com";
export const company = {
  name: "AdmissionCruise Edutech Pvt. Ltd.",
  email: "info@admissioncruise.com",
  phone: "+91 7909004266",
  tel: "+917909004266",
  whatsapp: "https://wa.me/917909004266",
};

export const preview = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_TARGET_ENV === "preview";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "AdmissionCruise", type: "website" },
  };
}
