import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageIntro, TextLink } from "@/components/navigator/Content";
import { LeadForm } from "@/components/navigator/LeadForm";
import { leadsAvailable } from "@/lib/integrations";
import { company, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contact us", "Contact the AdmissionCruise team by WhatsApp, phone or email, or request a counselling callback.", "/contact");

export default function Contact() {
  return <>
    <PageIntro label="CONTACT" title="Get in touch" description="Speak with AdmissionCruise about study options, counselling or an existing enquiry." />
    <div className="shell section-block detail-grid">
      <section className="form-panel"><h2>Counselling enquiries</h2><p className="mb-4">Share your preferred programme and contact details so our team can follow up.</p><LeadForm available={leadsAvailable()} source="contact" /></section>
      <aside className="detail-aside"><h2>AdmissionCruise</h2><p>{company.name}</p>
        <a className="text-link" href={`mailto:${company.email}`}><Mail size={17} aria-hidden="true" /> {company.email}</a>
        <a className="text-link" href={`tel:${company.tel}`}><Phone size={17} aria-hidden="true" /> {company.phone}</a>
        <a className="text-link" href={company.whatsapp}>Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
        <TextLink href="/faqs">Frequently asked questions</TextLink>
      </aside>
    </div>
  </>;
}
