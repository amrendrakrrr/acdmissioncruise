import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageIntro, TextLink } from "@/components/navigator/Content";
import { LeadForm } from "@/components/navigator/LeadForm";
import { leadsAvailable } from "@/lib/integrations";
import { attribution } from "@/lib/lead-attribution";
import { param, type Query } from "@/lib/discovery";
import { company, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Admissions counselling", "Request counselling for a course shortlist, eligibility, application steps or studying abroad.", "/counselling");

export default async function Counselling({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const { source, context } = attribution(param(params, "source"), param(params, "context"));
  return <>
    <PageIntro label="PERSONAL ADMISSIONS GUIDANCE" title="Talk to a counsellor" description="Get help making a shortlist, understanding eligibility or preparing for your next application." />
    <div className="shell section-block detail-grid">
      <section className="form-panel">
        <h2>Request a counselling callback</h2>
        <p className="mb-4">Tell us what you’d like to study and how to reach you.</p>
        <LeadForm available={leadsAvailable()} course={param(params, "course")} source={source} context={context} />
      </section>
      <aside className="detail-aside">
        <h2>Contact a counsellor</h2><p>Use WhatsApp, phone or email to speak with the AdmissionCruise team.</p>
        <a className="button" href={company.whatsapp}>Open WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href={`tel:${company.tel}`}><Phone size={16} aria-hidden="true" /> {company.phone}</a>
        <a className="text-link" href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" /> {company.email}</a>
        <TextLink href="/faqs">Counselling FAQs</TextLink>
      </aside>
    </div>
  </>;
}
