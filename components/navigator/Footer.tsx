import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/site";

const columns = [
  { heading: "Explore", links: [["Find universities", "/universities"], ["Browse courses", "/courses"], ["Study in India", "/study-india"], ["Study abroad", "/study-abroad"], ["Find scholarships", "/scholarships"]] },
  { heading: "Get guidance", links: [["Counselling", "/counselling"], ["Admissions services", "/services"], ["Student resources", "/resources"], ["FAQs", "/faqs"], ["MBBS abroad", "/mbbs-abroad"]] },
  { heading: "Company", links: [["About us", "/about"], ["Contact us", "/contact"], ["Privacy policy", "/privacy-policy"], ["Terms and conditions", "/terms"]] },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand"><Image src="/logo.png" alt="AdmissionCruise home" width={3464} height={543} sizes="180px" /></Link>
            <p>Education discovery and admissions guidance for students in India and around the world.</p>
            <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" />{company.email}</a>
            <a href={`tel:${company.tel}`}><Phone size={16} aria-hidden="true" />{company.phone}</a>
          </div>
          {columns.map(({ heading, links }) => (
            <nav aria-label={heading} key={heading}>
              <h2>{heading}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span><a href={company.whatsapp}>WhatsApp counselling <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </footer>
  );
}
