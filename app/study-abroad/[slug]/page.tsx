import { notFound } from "next/navigation";
import { EnquiryBanner, ExternalLink, PageIntro, SectionHeading, UniversityCard } from "@/components/navigator/Content";
import { universities } from "@/data/catalog";
import { destinations } from "@/data/guides";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const destination = (slug: string) => destinations.find((item) => item.slug === slug);
export const dynamicParams = false;
export const generateStaticParams = () => destinations.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const item = destination((await params).slug);
  return item ? pageMeta(`Study in ${item.name}`, item.summary, `/study-abroad/${item.slug}`) : {};
}

export default async function Destination({ params }: Props) {
  const item = destination((await params).slug);
  if (!item) notFound();
  const institutions = universities.filter((u) => u.country === item.name);
  const sections = [["Programmes and institutions", item.programmes], ["How to apply", item.application], ["Costs and funding", item.budget], ["Student visa guidance", item.visa]];
  return <>
    <PageIntro label="STUDY ABROAD" title={`Study in ${item.name === "United Kingdom" || item.name === "United States" ? "the " : ""}${item.name}`} description={item.summary} back={{ href: "/study-abroad", label: "All destinations" }} />
    <div className="shell section-block detail-grid">
      <div className="detail-main">
        {sections.map(([title, text]) => <section className="prose-card" key={title}><h2>{title}</h2><p>{text}</p></section>)}
      </div>
      <aside className="detail-aside"><h2>Official guidance</h2><p>Confirm current criteria with the institution and immigration authority. Decisions depend on your application.</p>{item.sources.map((source) => <ExternalLink key={source.url} source={source} />)}</aside>
    </div>
    <section className="shell section-block"><SectionHeading title={`Explore institutions in ${item.name}`} /><div className="grid-three">{institutions.map((u) => <UniversityCard item={u} key={u.slug} />)}</div></section>
    <div className="shell section-block"><EnquiryBanner source="study-abroad" context={item.slug} /></div>
  </>;
}
