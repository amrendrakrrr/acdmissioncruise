import { PageIntro } from "@/components/navigator/Content";
import { company, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy policy", "Read how AdmissionCruise handles counselling enquiries, chat and privacy requests.", "/privacy-policy");

export default function PrivacyPolicy() {
  return <>
    <PageIntro label="PRIVACY" title="Privacy policy" description="How AdmissionCruise Edutech Pvt. Ltd. handles information submitted through this website." />
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        <section className="prose-card"><h2>Counselling enquiries</h2><p>With your consent, we collect your name, email, phone, location, education level and programme preference. We use these details to respond to your enquiry, coordinate counselling and avoid duplicate requests. We also record the enquiry source and when consent was given.</p></section>
        <section className="prose-card"><h2>AI Counsellor</h2><p>When the AI Counsellor is available, your recent messages and language preference are sent to our AI provider to generate an answer. Keep personal contact information and documents out of chat. The counselling form in chat collects contact details separately for follow-up.</p></section>
        <section className="prose-card"><h2>Service operation and external links</h2><p>The website uses hosting and database providers to operate. It uses hashed network identifiers and request counts to limit abuse. If you follow a link to WhatsApp, a university or another provider, that service handles information under its own policy.</p></section>
        <section className="prose-card"><h2>Your privacy requests</h2><p>To ask about information you submitted, correct it, request deletion or withdraw consent for further contact, email <a href={`mailto:${company.email}`}>{company.email}</a>. We may need to verify your request before acting on it.</p></section>
      </div>
      <aside className="detail-aside"><h2>Privacy contact</h2><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></aside>
    </div>
  </>;
}
