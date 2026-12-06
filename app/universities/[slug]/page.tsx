import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryBanner, ExternalLink, PageIntro, StructuredData } from "@/components/navigator/Content";
import { programmeName, reviewedOn, universities, universityBySlug, type Source } from "@/data/catalog";
import { origin, pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => universities.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const item = universityBySlug((await params).slug);
  return item ? pageMeta(item.name, item.summary, `/universities/${item.slug}`) : {};
}

export default async function University({ params }: Props) {
  const item = universityBySlug((await params).slug);
  if (!item) notFound();
  const links: Source[] = [item.admissions, { label: "Official university website", url: item.website }];
  return <>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: item.name, url: item.website,
      mainEntityOfPage: `${origin}/universities/${item.slug}`, address: { "@type": "PostalAddress", addressLocality: item.city, addressRegion: item.region, addressCountry: item.country } }} />
    <PageIntro label="UNIVERSITY PROFILE" title={item.name} description={item.summary} back={{ href: "/universities", label: "Universities" }}>
      <div className="intro-meta"><span className="tag">{item.type}</span><span className="tag">Independent listing</span><p className="location"><MapPin size={16} aria-hidden="true" />{item.city}, {item.region}, {item.country}</p></div>
    </PageIntro>
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        {item.image && <figure>
          <div className="detail-image"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 90vw, 740px" /></div>
          <figcaption className="image-credit"><a href={item.image.source}>{item.image.alt}</a> · {item.image.credit.split(" · CC BY-SA 4.0")[0]} · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized or re-encoded</figcaption>
        </figure>}
        <section className="prose-card">
          <h2>Programmes to explore</h2>
          <ul className="programme-list list-clean">{item.programmes.map((programme) => <li key={programme.course}>
            <Link href={`/courses/${programme.course}`}>{programmeName(programme)}</Link>
            {programme.tuition && <small>{programme.tuition}</small>}
            {programme.source && <ExternalLink source={programme.source} />}
          </li>)}</ul>
        </section>
        <section className="prose-card"><h2>Eligibility</h2><p>{item.eligibility}</p></section>
        <section className="prose-card"><h2>How to apply</h2><p>{item.apply}</p><ExternalLink source={item.admissions} /></section>
        <section className="prose-card"><h2>Fees and scholarships</h2><p>Confirm the current fee schedule for your programme, intake and applicant category before you apply.</p>
          {item.fees ? <ExternalLink source={item.fees} /> : !item.programmes.some((p) => p.tuition) && <p>A fee amount is unavailable in this listing. Check the linked admissions source.</p>}
          <div>{item.funding ? <ExternalLink source={item.funding} /> : <Link className="text-link" href="/scholarships">Browse scholarship sources</Link>}</div>
        </section>
        <section className="prose-card"><h2>Recognition and placements</h2>
          {item.recognition ? <ExternalLink source={item.recognition} /> : <p>Check institutional and programme-specific recognition with the appropriate regulator or university.</p>}
          {item.outcomes ? <div><ExternalLink source={item.outcomes} /></div> : <p>Placement figures are unavailable in this listing.</p>}
        </section>
      </div>
      <aside className="detail-aside">
        <h2>Official sources</h2>
        <p>AdmissionCruise publishes this profile for independent research. Reviewed {reviewedOn}.</p>
        {links.map((source) => <ExternalLink key={source.url} source={source} />)}
        <Link className="button" href={`/counselling?source=university-profile&context=${item.slug}`}>Get counselling</Link>
      </aside>
    </div>
    <div className="shell section-block"><EnquiryBanner title={`Considering ${item.short}?`} source="university-profile" context={item.slug} /></div>
  </>;
}
