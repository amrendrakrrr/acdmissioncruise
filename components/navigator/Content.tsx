import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Course, Source, University } from "@/data/catalog";
import { withQuery } from "@/lib/discovery";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden="true" /></Link>;
}

export function ExternalLink({ source }: { source: Source }) {
  return <a className="text-link" href={source.url}>{source.label} <ArrowUpRight size={16} aria-hidden="true" /></a>;
}

export function PageIntro({ title, description, label, back, children }: { title: string; description: string; label?: string; back?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="shell">
        {back && <Link href={back.href} className="breadcrumb"><ArrowLeft size={15} aria-hidden="true" /> {back.label}</Link>}
        {label && <p className="eyebrow">{label}</p>}
        <h1>{title}</h1>
        <p className="intro-summary">{description}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ label, title, description, action }: { label?: string; title: string; description?: string; action?: { href: string; label: string } }) {
  return <div className="section-head">
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{description && <p>{description}</p>}</div>
    {action && <TextLink href={action.href}>{action.label}</TextLink>}
  </div>;
}

export function CampusPhoto({ asset, large = false }: { asset: NonNullable<University["image"]>; large?: boolean }) {
  return <figure className={large ? undefined : "campus-figure"}>
    <div className={large ? "detail-image" : "campus-cover"}>
      <Image src={asset.src} alt={asset.alt} fill sizes={large ? "(max-width: 760px) 90vw, 740px" : "(max-width: 680px) 100vw, 380px"} />
    </div>
    <figcaption className="image-credit"><a href={asset.source}>{asset.credit}</a> · <a href={asset.license.url}>{asset.license.label}</a> · Resized or re-encoded</figcaption>
  </figure>;
}

export function UniversityCard({ item, featured = false }: { item: University; featured?: boolean }) {
  return (
    <article className="university-card">
      {featured && (item.image ? (
        <CampusPhoto asset={item.image} />
      ) : <div className="campus-cover campus-placeholder" aria-hidden="true"><Building2 size={49} /></div>)}
      <div className="university-body">
        <span className="tag">{item.type}</span>
        <h3><Link href={`/universities/${item.slug}`}>{item.name}</Link></h3>
        <p className="location"><MapPin size={15} aria-hidden="true" /> {item.city}, {item.country === "India" ? item.region : item.country}</p>
        <p>{item.summary}</p>
        <TextLink href={`/universities/${item.slug}`}>View profile <span className="sr-only">for {item.name}</span></TextLink>
      </div>
    </article>
  );
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <div className="course-card-top"><span className="icon-tile"><GraduationCap size={23} aria-hidden="true" /></span><span className="tag">{course.category}</span></div>
      <h3><Link href={`/courses/${course.slug}`}>{course.name}</Link></h3>
      <p className="course-title">{course.title}</p>
      <p>{course.description}</p>
      <TextLink href={`/courses/${course.slug}`}>Explore {course.name}</TextLink>
    </article>
  );
}

export function EmptyResults({ href, title = "No matches found" }: { href: string; title?: string }) {
  return <div className="empty-state"><h2>{title}</h2><p>Try a different search term or clear your filters.</p><Link href={href} className="button button-outline">Clear filters</Link></div>;
}

export function Pagination({ path, filters, page, total }: { path: string; filters: Record<string, string>; page: number; total: number }) {
  if (total < 2) return null;
  const href = (next: number) => withQuery(path, { ...filters, page: next === 1 ? "" : String(next) });
  return <nav className="pagination" aria-label="Results pages">
    {page > 1 && <Link className="button button-outline" href={href(page - 1)}><ArrowLeft size={16} aria-hidden="true" /> Previous</Link>}
    <span aria-current="page">Page {page} of {total}</span>
    {page < total && <Link className="button button-outline" href={href(page + 1)}>Next <ArrowRight size={16} aria-hidden="true" /></Link>}
  </nav>;
}

export function EnquiryBanner({ title = "Talk through your next step", source = "website", course = "", context = "" }: { title?: string; source?: string; course?: string; context?: string }) {
  return <section className="enquiry-banner">
    <div><p className="eyebrow">ADMISSIONS COUNSELLING</p><h2>{title}</h2><p>Get guidance on shortlisting, eligibility and preparing your application.</p></div>
    <Link className="button button-white" href={withQuery("/counselling", { source, course, context })}>Get counselling <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </section>;
}

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
