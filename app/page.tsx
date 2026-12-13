import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CodeXml, Cog, Compass, Globe, GraduationCap, MapPin, MoveUpRight, Scale, School, Sparkles, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EnquiryBanner, SectionHeading, StructuredData, TextLink, UniversityCard } from "@/components/navigator/Content";
import { SearchBox } from "@/components/navigator/SearchBox";
import { courses, universities } from "@/data/catalog";
import { destinations, resources, scholarships } from "@/data/guides";
import { company, origin, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Find your next step in education", "Compare universities and courses, explore study abroad destinations and get personal admissions guidance.", "/");

const featuredCourses = courses.slice(0, 6);
const courseIcon = { mba: BriefcaseBusiness, btech: Cog, bba: BriefcaseBusiness, bca: CodeXml, llb: Scale, mbbs: Stethoscope };
const featuredUniversities = [universities[0], universities[2], universities[1]];

export default function Home() {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Organization", name: company.name, url: origin, logo: `${origin}/logo.png`, email: company.email, telephone: company.tel }} />
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><Compass size={16} aria-hidden="true" /> YOUR GLOBAL EDUCATION NAVIGATOR</p>
            <h1>Find the right place<br className="hero-break" /> to <em>go further.</em></h1>
            <p className="hero-lead">Discover universities, compare courses and get admissions guidance for your next step in India or abroad.</p>
            <SearchBox />
            <div className="trending"><span>Popular searches</span>{["MBA", "B.Tech", "Delhi", "Study abroad"].map((name) => (
              <Link key={name} href={name === "Study abroad" ? "/study-abroad" : `/search?q=${encodeURIComponent(name)}`}>{name}</Link>
            ))}</div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><Image src="/student-portrait.webp" alt="Student carrying books and a tablet" fill sizes="(max-width: 720px) 92vw, (max-width: 1020px) 42vw, 470px" preload /></div>
            <Link href="/study-abroad" className="hero-feature"><span className="icon-tile"><Globe size={24} aria-hidden="true" /></span><span><strong>Study without borders</strong><small>Explore destinations</small></span><ArrowUpRight size={20} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <div className="quick-strip">
        <div className="shell quick-links">
          <Link href="/universities"><School aria-hidden="true" /><span>Find a university</span><MoveUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/courses"><BookOpen aria-hidden="true" /><span>Explore courses</span><MoveUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/study-abroad"><Globe aria-hidden="true" /><span>Study abroad</span><MoveUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/scholarships"><GraduationCap aria-hidden="true" /><span>Find scholarships</span><MoveUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <section className="shell section-block">
        <SectionHeading label="FIND YOUR PROGRAMME" title="What do you want to study?" description="Start with a subject you enjoy or a career you’d like to explore." action={{ href: "/courses", label: "All courses" }} />
        <div className="home-courses">
          {featuredCourses.map((item) => {
            const Icon = courseIcon[item.slug as keyof typeof courseIcon] ?? GraduationCap;
            return <Link className="home-course" key={item.slug} href={`/courses/${item.slug}`}>
            <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span><strong>{item.name}</strong><small>{item.category}</small><ArrowUpRight className="tile-arrow" size={17} aria-hidden="true" />
          </Link>;
          })}
        </div>
      </section>
      <section className="section-tint">
        <div className="shell section-block">
          <SectionHeading label="UNIVERSITY DISCOVERY" title="Explore universities in India" description="Start with independent profiles and follow official sources for entry requirements and fees." action={{ href: "/universities", label: "All universities" }} />
          <div className="grid-three">{featuredUniversities.map((item) => <UniversityCard item={item} key={item.slug} featured />)}</div>
        </div>
      </section>
      <section className="shell section-block">
        <SectionHeading label="PLAN WHERE TO STUDY" title="Your next destination" />
        <div className="pathways">
          <div className="pathway pathway-dark"><MapPin size={30} aria-hidden="true" /><h3>Study in India</h3><p>Compare programmes, understand entrance routes and prepare for your next intake.</p><TextLink href="/study-india">Explore India</TextLink></div>
          <div className="pathway"><Globe size={30} aria-hidden="true" /><h3>Study abroad</h3><p>Compare applications, costs, funding and student visa requirements.</p>
            <div className="destination-chips">{destinations.map((d) => <Link href={`/study-abroad/${d.slug}`} key={d.slug}>{d.name}</Link>)}</div>
          </div>
        </div>
      </section>
      <section className="shell section-block home-resources">
        <SectionHeading label="PREPARE TO APPLY" title="Resources for the decisions ahead" action={{ href: "/resources", label: "All student resources" }} />
        <div className="resource-feature">
          <div><Sparkles size={29} aria-hidden="true" /><h3>On the lookout for funding?</h3><p>Compare {scholarships.length} official scholarship and aid sources across India and abroad.</p><TextLink href="/scholarships">Explore scholarships</TextLink></div>
          <ul>{resources.slice(0, 3).map((item) => <li key={item.slug}><Link href={`/resources/${item.slug}`}><span><small>{item.category}</small><strong>{item.title}</strong></span><ArrowRight size={20} aria-hidden="true" /></Link></li>)}</ul>
        </div>
      </section>
      <section className="shell credibility">
        <span className="icon-tile"><Compass size={25} aria-hidden="true" /></span>
        <div><h2>Guidance from AdmissionCruise</h2><p>AdmissionCruise Edutech Pvt. Ltd. helps students research programmes, understand requirements and prepare their applications.</p></div>
        <TextLink href="/about">About AdmissionCruise</TextLink>
      </section>
      <div className="shell section-block"><EnquiryBanner source="homepage" /></div>
    </>
  );
}
