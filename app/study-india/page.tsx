import { EnquiryBanner, PageIntro, SectionHeading, TextLink, UniversityCard } from "@/components/navigator/Content";
import { universities } from "@/data/catalog";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Study in India", "Explore Indian institutions, degree options, entrance routes and application guidance.", "/study-india");

export default function StudyIndia() {
  return <>
    <PageIntro label="STUDY IN INDIA" title="Find your next step in India" description="Explore institutions and programmes, check entrance requirements and plan your application." />
    <section className="shell section-block">
      <SectionHeading title="Explore Indian institutions" action={{ href: "/universities?location=India", label: "View India listings" }} />
      <div className="grid-three">{universities.filter((u) => u.country === "India").slice(0, 3).map((u) => <UniversityCard key={u.slug} item={u} featured />)}</div>
    </section>
    <section className="shell section-block">
      <SectionHeading title="Plan your application" />
      <div className="grid-three">
        <article className="list-tile"><h3>Choose a programme</h3><p>Compare degree levels, subject prerequisites and career pathways.</p><TextLink href="/courses">Explore courses</TextLink></article>
        <article className="list-tile"><h3>Check entrance routes</h3><p>Requirements vary by programme, campus and intake. Use the institution’s current bulletin.</p><TextLink href="/resources/application-checklist">Application checklist</TextLink></article>
        <article className="list-tile"><h3>Compare your costs</h3><p>Review tuition, living costs and scholarship eligibility before you apply.</p><TextLink href="/scholarships">Explore scholarships</TextLink></article>
      </div>
    </section>
    <div className="shell section-block"><EnquiryBanner source="study-india" /></div>
  </>;
}
