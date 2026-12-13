import { EnquiryBanner, PageIntro, TextLink } from "@/components/navigator/Content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Admissions services", "Get support with programme shortlists, applications, funding research and study abroad planning.", "/services");

const services = [
  { title: "Course and university shortlisting", description: "Compare programmes against your academic background, interests, location and budget.", href: "/universities", action: "Browse universities" },
  { title: "Application preparation", description: "Organise documents, entrance requirements and deadlines for your chosen institutions.", href: "/resources/application-checklist", action: "Read the checklist" },
  { title: "Study abroad planning", description: "Understand destination options and compare official study, funding and immigration guidance.", href: "/study-abroad", action: "Explore destinations" },
  { title: "Funding research", description: "Find scholarship sources and review published eligibility and application steps.", href: "/scholarships", action: "Find funding" },
];

export default function Services() {
  return <>
    <PageIntro label="ADMISSIONS SERVICES" title="Guidance for your application" description="Plan your next step with support for research, shortlisting and application preparation." />
    <div className="shell section-block grid-three">{services.map((item) => <article key={item.title} className="list-tile"><h2>{item.title}</h2><p>{item.description}</p><TextLink href={item.href}>{item.action}</TextLink></article>)}</div>
    <div className="shell section-block"><EnquiryBanner source="services" /></div>
  </>;
}
