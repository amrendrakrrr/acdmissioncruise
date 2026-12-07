import { ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";
import { EnquiryBanner, PageIntro, SectionHeading, TextLink } from "@/components/navigator/Content";
import { destinations } from "@/data/guides";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Study abroad", "Compare applications, tuition, scholarships and official student visa guidance in five destinations.", "/study-abroad");

export default function StudyAbroad() {
  return <>
    <PageIntro label="GLOBAL STUDY" title="Explore study abroad destinations" description="Compare degrees, application routes, funding and official visa guidance across five countries." />
    <div className="shell section-block detail-grid">
      <div>
        <SectionHeading title="Choose a destination" />
        <div className="destination-list">
          {destinations.map((d) => <Link className="destination-link" key={d.slug} href={`/study-abroad/${d.slug}`}><span className="icon-tile"><Globe aria-hidden="true" size={22} /></span><div><h2>{d.name}</h2><p>{d.summary}</p></div><ArrowUpRight aria-hidden="true" size={20} /></Link>)}
        </div>
      </div>
      <aside className="detail-aside"><h2>Prepare before you apply</h2><p>Look at the full cost of study and check requirements for your course and destination.</p><TextLink href="/resources/study-abroad-budget">Build a budget</TextLink><TextLink href="/scholarships">Find funding</TextLink></aside>
    </div>
    <div className="shell section-block"><EnquiryBanner source="study-abroad" /></div>
  </>;
}
