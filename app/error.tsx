"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section className="shell section-block"><h1>We couldn’t load this page</h1><p className="my-4">Try again or return to the homepage.</p><div className="flex flex-wrap gap-3"><button className="button" onClick={reset}>Try again</button><Link className="button button-outline" href="/">Back to homepage</Link></div></section>;
}
