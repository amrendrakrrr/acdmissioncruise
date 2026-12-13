import { getPrisma } from "@/lib/prisma";
import { attribution } from "@/lib/lead-attribution";
import { educationLevels, preferredCourses } from "@/lib/lead-fields";
import { leadsAvailable } from "@/lib/integrations";
import { clientKey, errorResponse, field, json, readObject, RequestError, takeQuota } from "@/lib/request-guard";

export function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  try {
    const data = await readObject(request, 4096);
    const name = field(data, "name");
    const email = field(data, "email").toLowerCase();
    const rawPhone = field(data, "phone");
    const phone = rawPhone.replace(/\D/g, "");
    const course = field(data, "course");
    const location = field(data, "location");
    const education = field(data, "education");
    const { source, context } = attribution(field(data, "source"), field(data, "context"));
    if (data.consent !== true) throw new RequestError(400, "Please consent to being contacted about your enquiry.");
    if (field(data, "website")) throw new RequestError(400, "We could not accept this form.");
    if (
      name.length < 2 || name.length > 100 || /[<>\p{Cc}]/u.test(name) ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      rawPhone.length > 23 || !/^\+?[\d ()-]+$/.test(rawPhone) || !/^\d{8,15}$/.test(phone) ||
      !preferredCourses.includes(course) || !educationLevels.includes(education) ||
      location.length < 2 || location.length > 100 || /[<>\p{Cc}]/u.test(location)
    ) throw new RequestError(400, "Check your contact details, location and programme.");

    if (!leadsAvailable()) throw new RequestError(503, "Online enquiries are temporarily unavailable. Contact us by phone or WhatsApp.");
    await takeQuota("leads", clientKey(request), 8, 900);

    await getPrisma().$transaction(async (tx) => {
      const locks = [`email:${email}`, `phone:${phone}`].sort();
      for (const lock of locks) {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${lock}, 0))`;
      }
      const existing = await tx.lead.findFirst({
        where: { OR: [{ email }, { phone }], course, consentAt: { gte: new Date(Date.now() - 86400000) } },
        select: { id: true },
      });
      if (!existing) {
        await tx.lead.create({ data: { name, email, phone, course, location, education, source, context: context || null, consentAt: new Date(), consentVersion: "2026-12-06" }, select: { id: true } });
      }
    });
    return json({ success: true }, 202);
  } catch (error) {
    return errorResponse(error, "We could not save your enquiry. Please try again or contact us directly.");
  }
}
