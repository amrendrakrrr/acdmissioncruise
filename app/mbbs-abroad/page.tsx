import { EnquiryBanner, ExternalLink, PageIntro, TextLink } from "@/components/navigator/Content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("MBBS abroad guidance", "Research medical degrees overseas and check the rules for returning to practise in India.", "/mbbs-abroad");

export default function MedicineAbroad() {
  return <>
    <PageIntro label="MEDICAL EDUCATION" title="Research medical degrees abroad" description="Before you apply, check the programme’s curriculum, clinical training, costs and recognition in the country where you intend to practise." />
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        <section className="prose-card"><h2>Check the programme</h2><p>Verify the degree title, language of instruction, admission requirements, clinical placement sites and complete fee schedule directly with the institution.</p></section>
        <section className="prose-card"><h2>Check registration rules</h2><p>Students planning to practise in India should check the National Medical Commission’s current foreign medical graduate rules for their circumstances before paying any fees.</p><ExternalLink source={{ label: "National Medical Commission rules and regulations", url: "https://nmc.org.in/page/rules-regulations-rules-regulations-nmc" }} /></section>
      </div>
      <aside className="detail-aside"><h2>Explore related guidance</h2><TextLink href="/courses/mbbs">MBBS programme guide</TextLink><TextLink href="/resources/study-abroad-budget">Study abroad budget</TextLink></aside>
    </div>
    <div className="shell section-block"><EnquiryBanner source="mbbs-abroad" course="MBBS" /></div>
  </>;
}
