import Link from "next/link";
import { CourseCard, EmptyResults, PageIntro, Pagination } from "@/components/navigator/Content";
import { courses } from "@/data/catalog";
import { matchesText, paginate, param, type Query } from "@/lib/discovery";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Explore courses and degrees", "Compare undergraduate and postgraduate programmes, eligibility, duration and career pathways.", "/courses");
const categories = [...new Set(courses.map((course) => course.category))].sort();

export default async function Courses({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const filters = Object.fromEntries(["q", "category", "level", "sort"].map((key) => [key, param(params, key)]));
  const results = courses.filter((course) => matchesText(filters.q, `${course.name} ${course.title} ${course.description}`)
    && (!filters.category || filters.category === course.category)
    && (!filters.level || filters.level === course.level));
  if (filters.sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  const { page, total, items } = paginate(results, param(params, "page"), 9);
  return <>
    <PageIntro label="COURSE DIRECTORY" title="Explore courses and degrees" description="Compare areas of study, entry requirements, duration and the careers each programme can lead to." />
    <div className="shell section-block directory-layout">
      <form action="/courses" className="filter-panel" aria-label="Course filters">
        <h2>Filter courses</h2>
        <div className="filter-fields">
          <label className="wide">Search <input type="search" name="q" defaultValue={filters.q} placeholder="Course or subject" maxLength={140} /></label>
          <label>Subject <select name="category" defaultValue={filters.category}><option value="">All subjects</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Level <select name="level" defaultValue={filters.level}><option value="">All levels</option><option>Undergraduate</option><option>Postgraduate</option></select></label>
          <label>Sort by <select name="sort" defaultValue={filters.sort}><option value="">Featured</option><option value="name">Name A–Z</option></select></label>
        </div>
        <div className="filter-actions"><button className="button">Apply filters</button><Link className="text-link" href="/courses">Reset</Link></div>
      </form>
      <div>
        <div className="results-head"><h2>Programme results</h2><p>{results.length} {results.length === 1 ? "programme" : "programmes"}</p></div>
        {items.length ? <><div className="directory-cards">{items.map((course) => <CourseCard key={course.slug} course={course} />)}</div><Pagination path="/courses" filters={filters} page={page} total={total} /></> : <EmptyResults href="/courses" />}
      </div>
    </div>
  </>;
}
