import { BookOpen } from "lucide-react";
import { EnquiryBanner, PageIntro, TextLink } from "@/components/navigator/Content";
import { resources } from "@/data/guides";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Student resources", "Read guides on university applications, choosing a career, study abroad budgets and admissions.", "/resources");

export default function Resources() {
  return <>
    <PageIntro label="STUDENT GUIDES" title="Student resources" description="Work through the decisions that shape your education, from your first shortlist to the final application." />
    <div className="shell section-block grid-three">{resources.map((item) => <article className="list-tile" key={item.slug}>
      <span className="icon-tile"><BookOpen aria-hidden="true" size={22} /></span><p><span className="tag">{item.category}</span></p><h2>{item.title}</h2><p>{item.summary}</p><TextLink href={`/resources/${item.slug}`}>Read guide <span className="sr-only">{item.title}</span></TextLink>
    </article>)}</div>
    <div className="shell section-block"><EnquiryBanner source="resources" /></div>
  </>;
}
