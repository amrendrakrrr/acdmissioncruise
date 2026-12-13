import Link from "next/link";
import { EmptyResults, PageIntro, Pagination, UniversityCard } from "@/components/navigator/Content";
import { courses, hasPublishedFees, programmeName, ugcUniversityCount, universities, universityLocation } from "@/data/catalog";
import { matchesText, paginate, param, type Query } from "@/lib/discovery";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Find universities", "Search and compare Indian universities in the UGC directory and international profiles by location, institution type, programme and fee availability.", "/universities");

const options = (values: string[]) => [...new Set(values)].sort();
const locations = options(universities.flatMap(({ city, region, country }) => [city, region, country]).filter(Boolean));
const types = options(universities.flatMap(({ type, registry }) => registry ? [type, registry.type] : [type]));

export default async function Universities({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const filters = Object.fromEntries(["q", "location", "type", "course", "category", "recognition", "fees", "sort"].map((key) => [key, param(params, key)]));
  const results = universities.filter((item) => {
    const { q, location, type, course, category, recognition, fees } = filters;
    return matchesText(q, `${item.name} ${item.short} ${universityLocation(item)} ${item.registry?.name ?? ""} ${item.registry?.address ?? ""} ${item.registry?.postalCode ?? ""} ${item.programmes.map(programmeName).join(" ")}`)
      && (!location || [item.city, item.region, item.country].includes(location))
      && (!type || item.type === type || item.registry?.type === type)
      && (!course || item.programmes.some((p) => p.course === course))
      && (!category || item.programmes.some((p) => courses.some((c) => c.slug === p.course && c.category === category)))
      && (!recognition || Boolean(item.recognition))
      && (!fees || hasPublishedFees(item));
  });
  if (filters.sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "location") results.sort((a, b) => universityLocation(a).localeCompare(universityLocation(b)) || a.name.localeCompare(b.name));
  const { page, total, items } = paginate(results, param(params, "page"), 12);
  return <>
    <PageIntro label="UNIVERSITY DIRECTORY" title="Find a university that fits" description={`Search ${ugcUniversityCount.toLocaleString("en-IN")} UGC-listed universities in India alongside other Indian and international profiles. Filter by location, institution type or programme.`} />
    <div className="shell section-block directory-layout">
      <form key={JSON.stringify(filters)} action="/universities" className="filter-panel" aria-label="University filters">
        <h2>Filter universities</h2>
        <div className="filter-fields">
          <label className="wide">Search <input type="search" name="q" defaultValue={filters.q} placeholder="Name or keyword" maxLength={140} /></label>
          <label>Location <select name="location" defaultValue={filters.location}><option value="">All locations</option>{locations.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Institution type <select name="type" defaultValue={filters.type}><option value="">All types</option>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Programme <select name="course" defaultValue={filters.course}><option value="">All programmes</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
          <label>Course category <select name="category" defaultValue={filters.category}><option value="">All categories</option>{options(courses.map((c) => c.category)).map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Recognition <select name="recognition" defaultValue={filters.recognition}><option value="">Any listing</option><option value="published">Official source available</option></select></label>
          <label>Fees <select name="fees" defaultValue={filters.fees}><option value="">Any listing</option><option value="published">Official fees available</option></select></label>
          <label>Sort by <select name="sort" defaultValue={filters.sort}><option value="">Featured</option><option value="name">Name A–Z</option><option value="location">Location A–Z</option></select></label>
        </div>
        <div className="filter-actions"><button className="button">Apply filters</button><Link className="text-link" href="/universities">Reset</Link></div>
      </form>
      <div>
        <div className="results-head"><h2>University results</h2><p>{results.length} {results.length === 1 ? "institution" : "institutions"}</p></div>
        {items.length ? <><div className="directory-cards">{items.map((item) => <UniversityCard key={item.slug} item={item} />)}</div><Pagination path="/universities" filters={filters} page={page} total={total} /></> : <EmptyResults href="/universities" />}
      </div>
    </div>
  </>;
}
