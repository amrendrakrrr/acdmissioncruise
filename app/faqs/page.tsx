import { PageIntro, TextLink } from "@/components/navigator/Content";
import { faqs } from "@/data/guides";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Frequently asked questions", "Find answers to common questions about university listings, fees, counselling and the AI Counsellor.", "/faqs");

export default function FAQs() {
  return <>
    <PageIntro label="HELP CENTRE" title="Frequently asked questions" description="Find answers about admissions research and using AdmissionCruise." />
    <div className="shell section-block detail-grid">
      <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      <aside className="detail-aside"><h2>Need more help?</h2><TextLink href="/contact">Contact AdmissionCruise</TextLink></aside>
    </div>
  </>;
}
