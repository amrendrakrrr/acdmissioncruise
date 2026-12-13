import { PageIntro, TextLink } from "@/components/navigator/Content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms and conditions", "Read the terms for using AdmissionCruise education discovery and guidance.", "/terms");

export default function Terms() {
  return <>
    <PageIntro label="WEBSITE TERMS" title="Terms and conditions" description="These terms apply to your use of the AdmissionCruise website and its education guidance." />
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        <section className="prose-card"><h2>Education information</h2><p>Use the site to research study options. Institutions and authorities control their application decisions, fees, deadlines, scholarships and visas. Verify those details with the official organisation before acting.</p></section>
        <section className="prose-card"><h2>Using the site</h2><p>Submit accurate information for your own enquiry or with permission. Use the site lawfully and respect the privacy of other people. Automated abuse and spam may be limited.</p></section>
        <section className="prose-card"><h2>External websites and content</h2><p>Third-party sites set their own terms. Campus photographs carry the attribution and licence indicated on their profiles. Institution names are used to identify independent listings.</p></section>
      </div>
      <aside className="detail-aside"><h2>Related information</h2><TextLink href="/privacy-policy">Privacy policy</TextLink><TextLink href="/contact">Contact AdmissionCruise</TextLink></aside>
    </div>
  </>;
}
