import Link from "next/link";
import { EmptyResults, PageIntro, Pagination, UniversityCard } from "@/components/navigator/Content";
import { courses, hasPublishedFees, programmeName, universities } from "@/data/catalog";
import { matchesText, paginate, param, type Query } from "@/lib/discovery";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Find universities", "Search and compare Indian and international universities by location, institution type, programme and official fee availability.", "/universities");

const options = (values: string[]) => [...new Set(values)].sort();
const locations = options(universities.flatMap(({ city, region, country }) => [city, region, country]));
const types = options(universities.map(({ type }) => type));

export default async function Universities({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const filters = Object.fromEntries(["q", "location", "type", "course", "category", "recognition", "fees", "sort"].map((key) => [key, param(params, key)]));
  const results = universities.filter((item) => {
    const { q, location, type, course, category, recognition, fees } = filters;
    return matchesText(q, `${item.name} ${item.short} ${item.city} ${item.region} ${item.country} ${item.programmes.map(programmeName).join(" ")}`)
      && (!location || [item.city, item.region, item.country].includes(location))
      && (!type || item.type === type)
      && (!course || item.programmes.some((p) => p.course === course))
      && (!category || item.programmes.some((p) => courses.some((c) => c.slug === p.course && c.category === category)))
      && (!recognition || Boolean(item.recognition))
      && (!fees || hasPublishedFees(item));
  });
  if (filters.sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "location") results.sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
  const { page, total, items } = paginate(results, param(params, "page"), 6);
  return <>
    <PageIntro label="UNIVERSITY DIRECTORY" title="Find a university that fits" description="Explore independent profiles in India and abroad. Compare programmes, then check official requirements and fees." />
    <div className="shell section-block directory-layout">
      <form action="/universities" className="filter-panel" aria-label="University filters">
        <h2>Filter universities</h2>
        <div className="filter-fields">
          <label className="wide">Search <input type="search" name="q" defaultValue={filters.q} placeholder="Name or keyword" maxLength={140} /></label>
          <label>Location <select name="location" defaultValue={filters.location}><option value="">All locations</option>{locations.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Institution type <select name="type" defaultValue={filters.type}><option value="">All types</option>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Programme <select name="course" defaultValue={filters.course}><option value="">All programmes</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
          <label>Course category <select name="category" defaultValue={filters.category}><option value="">All categories</option>{options(courses.map((c) => c.category)).map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Recognition <select name="recognition" defaultValue={filters.recognition}><option value="">Any listing</option><option value="published">Official source available</option></select></label>
          <label>Fees <select name="fees" defaultValue={filters.fees}><option value="">Any listing</option><option value="published">Official fees available</option></select></label>
          <label>Sort by <select name="sort" defaultValue={filters.sort}><option value="">Featured</option><option value="name">Name A–Z</option><option value="location">City A–Z</option></select></label>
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
