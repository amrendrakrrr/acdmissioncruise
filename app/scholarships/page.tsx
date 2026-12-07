import { EnquiryBanner, ExternalLink, PageIntro } from "@/components/navigator/Content";
import { scholarships } from "@/data/guides";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Scholarships and funding", "Find official scholarships and student aid sources in India and abroad.", "/scholarships");

export default function Scholarships() {
  return <>
    <PageIntro label="STUDENT FUNDING" title="Scholarships and funding" description="Explore official programmes and institution funding. Check eligibility and deadlines with the organisation that awards the funding." />
    <div className="shell section-block grid-three">
      {scholarships.map((item, index) => <article className="list-tile" id={`opportunity-${index + 1}`} key={item.name}>
        <span className="tag">{item.region} · {item.type}</span><h2>{item.name}</h2><p>{item.description}</p><ExternalLink source={{ label: "Official funding information", url: item.url }} />
      </article>)}
    </div>
    <div className="shell section-block"><EnquiryBanner source="scholarships" /></div>
  </>;
}
