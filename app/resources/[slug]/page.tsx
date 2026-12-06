import { notFound } from "next/navigation";
import { PageIntro, TextLink } from "@/components/navigator/Content";
import { resources } from "@/data/guides";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const resource = (slug: string) => resources.find((item) => item.slug === slug);
export const dynamicParams = false;
export const generateStaticParams = () => resources.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const item = resource((await params).slug);
  return item ? pageMeta(item.title, item.summary, `/resources/${item.slug}`) : {};
}

export default async function Resource({ params }: Props) {
  const item = resource((await params).slug);
  if (!item) notFound();
  return <>
    <PageIntro label={item.category.toUpperCase()} title={item.title} description={item.summary} back={{ href: "/resources", label: "Student resources" }} />
    <div className="shell section-block detail-grid">
      <article className="detail-main">{item.sections.map((section) => <section className="prose-card" key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</article>
      <aside className="detail-aside"><h2>More student guides</h2>{resources.filter((other) => item !== other).map((other) => <TextLink href={`/resources/${other.slug}`} key={other.slug}>{other.title}</TextLink>)}</aside>
    </div>
  </>;
}
