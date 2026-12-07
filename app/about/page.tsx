import { EnquiryBanner, PageIntro, TextLink } from "@/components/navigator/Content";
import { company, pageMeta } from "@/lib/site";

export const metadata = pageMeta("About AdmissionCruise", "Learn how AdmissionCruise Edutech Pvt. Ltd. provides education discovery and admissions guidance.", "/about");

export default function About() {
  return <>
    <PageIntro label="OUR COMPANY" title="About AdmissionCruise" description="AdmissionCruise helps students in India and abroad understand their study options and prepare for admissions." />
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        <section className="prose-card"><h2>What we do</h2><p>We help you compare programmes and institutions, find relevant admissions and funding sources, and make a plan for your next application.</p><TextLink href="/services">Explore guidance services</TextLink></section>
        <section className="prose-card"><h2>How we source our listings</h2><p>Our profiles link to official institution, scholarship and government resources. Each profile identifies its listing status and links to the relevant evidence. Check current costs, deadlines and requirements before applying.</p><TextLink href="/universities">Explore the directory</TextLink></section>
      </div>
      <aside className="detail-aside"><h2>Company details</h2><p>{company.name}</p><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a><a className="text-link" href={`tel:${company.tel}`}>{company.phone}</a><TextLink href="/contact">Contact the team</TextLink></aside>
    </div>
    <div className="shell section-block"><EnquiryBanner /></div>
  </>;
}
