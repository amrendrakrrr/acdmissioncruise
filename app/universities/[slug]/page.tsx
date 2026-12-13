import { MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CampusPhoto, EnquiryBanner, ExternalLink, PageIntro, StructuredData } from "@/components/navigator/Content";
import { programmeName, reviewedOn, ugcSnapshotDate, ugcSource, universities, universityBySlug, universityLocation, type Source } from "@/data/catalog";
import { origin, pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => universities.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const item = universityBySlug((await params).slug);
  if (!item) return {};
  if (item.registry && !item.programmes.length) {
    return pageMeta(
      `${item.name}, ${item.region}`,
      `View the listed address and UGC status for ${item.name}, a ${item.type.toLowerCase()} in ${item.region}.`,
      `/universities/${item.slug}`,
    );
  }
  return pageMeta(item.name, item.summary, `/universities/${item.slug}`);
}

export default async function University({ params }: Props) {
  const item = universityBySlug((await params).slug);
  if (!item) notFound();
  const registryOnly = Boolean(item.registry && !item.programmes.length);
  const links: Source[] = [item.admissions];
  if (item.registry && item.admissions.url !== ugcSource.url) links.push(ugcSource);
  if (item.website) links.push({ label: registryOnly ? "Website listed by UGC" : "Official institution website", url: item.website });
  if (item.directory) links.push(item.directory);
  return <>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: item.name, url: item.website,
      mainEntityOfPage: `${origin}/universities/${item.slug}`, address: { "@type": "PostalAddress", addressLocality: item.city || undefined, addressRegion: item.region, addressCountry: item.country, streetAddress: item.registry?.address, postalCode: item.registry?.postalCode } }} />
    <PageIntro label="UNIVERSITY PROFILE" title={item.name} description={item.summary} back={{ href: "/universities", label: "Universities" }}>
      <div className="intro-meta"><span className="tag">{item.type}</span><span className="tag">Independent listing</span><p className="location"><MapPin size={16} aria-hidden="true" />{universityLocation(item)}</p></div>
    </PageIntro>
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        {item.image && <CampusPhoto asset={item.image} large />}
        {item.registry && <section className="prose-card">
          <h2>University details</h2>
          <dl className="registry-facts">
            {item.registry.name !== item.name && <div className="registry-wide"><dt>Name in the UGC directory</dt><dd>{item.registry.name}</dd></div>}
            <div><dt>Institution type</dt><dd>{item.registry.type}</dd></div>
            <div><dt>State or union territory</dt><dd>{item.registry.region}</dd></div>
            <div><dt>UGC status as listed</dt><dd>{item.registry.status}</dd></div>
            {item.registry.postalCode && <div><dt>PIN code</dt><dd>{item.registry.postalCode}</dd></div>}
            {item.registry.address && <div className="registry-wide"><dt>Listed address</dt><dd>{item.registry.address}</dd></div>}
          </dl>
        </section>}
        {registryOnly ? <section className="prose-card">
          <h2>Programmes, admissions and fees</h2>
          <p>Check the university’s current prospectus for programmes, entry requirements, fees and application deadlines.</p>
          {item.website
            ? <ExternalLink source={{ label: "Website listed by UGC", url: item.website }} />
            : <ExternalLink source={ugcSource} />}
        </section> : <>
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
            {item.feeGuide && <div><ExternalLink source={item.feeGuide} /></div>}
            <div>{item.funding ? <ExternalLink source={item.funding} /> : <Link className="text-link" href="/scholarships">Browse scholarship sources</Link>}</div>
          </section>
          <section className="prose-card"><h2>Recognition and placements</h2>
            {item.recognition ? <ExternalLink source={item.recognition} /> : <p>Check institutional and programme-specific recognition with the appropriate regulator or university.</p>}
            {item.outcomes ? <div><ExternalLink source={item.outcomes} /></div> : <p>Placement figures are unavailable in this listing.</p>}
          </section>
        </>}
      </div>
      <aside className="detail-aside">
        <h2>Official sources</h2>
        <p>{item.registry ? `UGC directory snapshot from ${ugcSnapshotDate}.` : `AdmissionCruise publishes this profile for independent research. Reviewed ${reviewedOn}.`}</p>
        {links.map((source) => <ExternalLink key={source.url} source={source} />)}
        <Link className="button" href={`/counselling?source=university-profile&context=${item.slug}`}>Get counselling</Link>
      </aside>
    </div>
    <div className="shell section-block"><EnquiryBanner title={registryOnly ? "Need help comparing universities?" : `Considering ${item.short}?`} source="university-profile" context={item.slug} /></div>
  </>;
}
