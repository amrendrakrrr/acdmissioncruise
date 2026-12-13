import Link from "next/link";
import { PageIntro } from "@/components/navigator/Content";

export default function NotFound() {
  return <>
    <PageIntro title="We couldn’t find that page" description="Use site search or return to the homepage to keep exploring." />
    <div className="shell section-block flex flex-wrap gap-3"><Link href="/search" className="button">Search the site</Link><Link href="/" className="button button-outline">Back to homepage</Link></div>
  </>;
}
