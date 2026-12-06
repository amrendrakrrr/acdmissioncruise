import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryBanner, ExternalLink, PageIntro, TextLink } from "@/components/navigator/Content";
import { courseBySlug, courses, programmeName, universities } from "@/data/catalog";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const course = courseBySlug((await params).slug);
  return course ? pageMeta(`${course.name} course guide`, course.description, `/courses/${course.slug}`) : {};
}

export default async function Course({ params }: Props) {
  const course = courseBySlug((await params).slug);
  if (!course) notFound();
  const listed = universities.flatMap((university) => university.programmes.filter((programme) => programme.course === course.slug).map((programme) => ({ university, programme })));
  return <>
    <PageIntro label="PROGRAMME GUIDE" title={`${course.name} · ${course.title}`} description={course.description} back={{ href: "/courses", label: "Courses" }}>
      <div className="intro-meta"><span className="tag">{course.level}</span><span className="tag">{course.category}</span><span>{course.duration}</span></div>
    </PageIntro>
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        <section className="prose-card"><h2>Who can apply?</h2><p>{course.eligibility}</p></section>
        <section className="prose-card"><h2>Career pathways</h2><ul>{course.careers.map((career) => <li key={career}>{career}</li>)}</ul></section>
        <section className="prose-card"><h2>Where to study</h2><p>Check the individual institution’s requirements, published costs and course title.</p>
          {listed.length ? <ul className="programme-list list-clean">{listed.map(({ university, programme }) => <li key={university.slug}>
            <Link href={`/universities/${university.slug}`}>{university.name}</Link>
            <small>{programmeName(programme)} · {university.city}, {university.country}</small>
            <small>{programme.tuition || "See the official source for current tuition."}</small>
            <ExternalLink source={programme.source ?? university.fees ?? university.admissions} />
          </li>)}</ul> : <p>Explore the university directory for related options.</p>}
        </section>
      </div>
      <aside className="detail-aside"><h2>Plan your application</h2><p>Keep track of deadlines, documents and any programme-specific entrance tests.</p><TextLink href="/resources/application-checklist">Application checklist</TextLink><TextLink href="/scholarships">Scholarships and funding</TextLink></aside>
    </div>
    <div className="shell section-block"><EnquiryBanner title={`Thinking about ${course.name}?`} source="course-profile" course={course.name} context={course.slug} /></div>
  </>;
}
