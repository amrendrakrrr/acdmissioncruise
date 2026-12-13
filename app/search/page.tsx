import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EmptyResults, PageIntro, Pagination } from "@/components/navigator/Content";
import { SearchBox } from "@/components/navigator/SearchBox";
import { discover, paginate, param, resultTypes, type Query } from "@/lib/discovery";
import { pageMeta } from "@/lib/site";

export const metadata = { ...pageMeta("Search AdmissionCruise", "Find universities, programmes, destinations, scholarships and student resources.", "/search"), robots: { index: false, follow: true } };

export default async function Search({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const q = param(params, "q");
  const kind = param(params, "kind");
  const sort = param(params, "sort");
  const results = discover(q, kind, sort);
  const { page, total, items } = paginate(results, param(params, "page"));
  return <>
    <PageIntro title="Search AdmissionCruise" description="Find universities, courses, locations and guidance in one place."><SearchBox initial={q} compact /></PageIntro>
    <div className="shell section-block directory-layout">
      <form action="/search" className="filter-panel" aria-label="Search filters">
        <h2>Refine results</h2>
        <input type="hidden" name="q" value={q} />
        <div className="filter-fields">
          <label>Result type <select name="kind" defaultValue={kind}><option value="">All types</option>{resultTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
          <label>Sort by <select name="sort" defaultValue={sort}><option value="">Relevance</option><option value="name">Name A–Z</option></select></label>
        </div>
        <div className="filter-actions"><button className="button">Apply filters</button><Link className="text-link" href={q ? `/search?q=${encodeURIComponent(q)}` : "/search"}>Reset</Link></div>
      </form>
      <div>
        <div className="results-head"><h2>{q ? `Results for “${q}”` : "Browse all results"}</h2><p>{results.length} {results.length === 1 ? "match" : "matches"}</p></div>
        {items.length ? <><div className="result-list">{items.map((item) => <Link key={item.href} href={item.href}><div><span className="tag">{item.kind}</span><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight size={19} aria-hidden="true" /></Link>)}</div><Pagination path="/search" filters={{ q, kind, sort }} page={page} total={total} /></> : <EmptyResults href="/search" />}
      </div>
    </div>
  </>;
}
