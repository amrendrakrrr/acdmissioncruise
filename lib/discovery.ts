import { courses, programmeName, universities, universityLocation } from "@/data/catalog";
import { destinations, resources, scholarships } from "@/data/guides";

export type Query = Record<string, string | string[] | undefined>;
export const param = (query: Query, key: string) => {
  const value = query[key];
  return typeof value === "string" ? value.trim().slice(0, 140) : "";
};

export const resultTypes = ["University", "Course", "Location", "Destination", "Resource", "Scholarship"] as const;
export type SearchItem = { title: string; kind: typeof resultTypes[number]; description: string; href: string; terms?: string };

const locations = [...new Set(universities.flatMap(({ city, region }) => [city, region]).filter(Boolean))];
export const searchIndex: SearchItem[] = [
  ...universities.map((u): SearchItem => ({
    title: u.name, kind: "University", description: universityLocation(u), href: `/universities/${u.slug}`,
    terms: `${u.short} ${u.registry?.name ?? ""} ${u.registry?.address ?? ""} ${u.registry?.postalCode ?? ""} ${u.type} ${u.programmes.map(programmeName).join(" ")}`,
  })),
  ...courses.map((c): SearchItem => ({
    title: c.name, kind: "Course", description: c.title, href: `/courses/${c.slug}`, terms: `${c.category} ${c.description}`,
  })),
  ...locations.map((location): SearchItem => ({
    title: location, kind: "Location", description: "Find institutions in this location", href: `/universities?location=${encodeURIComponent(location)}`,
  })),
  ...destinations.map((d): SearchItem => ({
    title: d.name, kind: "Destination", description: "Study abroad guide", href: `/study-abroad/${d.slug}`, terms: `${d.code} ${d.summary} visa cost`,
  })),
  ...resources.map((r): SearchItem => ({
    title: r.title, kind: "Resource", description: r.summary, href: `/resources/${r.slug}`, terms: r.category,
  })),
  ...scholarships.map((s, i): SearchItem => ({
    title: s.name, kind: "Scholarship", description: s.region, href: `/scholarships#opportunity-${i + 1}`, terms: s.description,
  })),
];

export const normalize = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
export const matchesText = (query: string, text: string) => {
  const haystack = normalize(text);
  return normalize(query).split(" ").every((word) => haystack.includes(word));
};

export function discover(query: string, kind = "", sort = "") {
  const term = normalize(query);
  const results = searchIndex.filter((item) =>
    (!kind || item.kind === kind) && matchesText(term, `${item.title} ${item.description} ${item.terms ?? ""}`),
  );
  if (sort === "name") return results.sort((a, b) => a.title.localeCompare(b.title));
  if (!term) return results;
  function rank(item: SearchItem) {
    const title = normalize(item.title);
    return title === term ? 0 : title.startsWith(term) ? 1 : title.includes(term) ? 2 : 3;
  }
  return results.sort((a, b) => rank(a) - rank(b));
}

export function paginate<T>(items: T[], requested: string, size = 9) {
  const total = Math.max(1, Math.ceil(items.length / size));
  const page = Math.max(1, Math.min(total, Number.parseInt(requested, 10) || 1));
  return { page, total, items: items.slice((page - 1) * size, page * size) };
}

export function withQuery(path: string, values: Record<string, string>) {
  const params = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
  return params.size ? `${path}?${params}` : path;
}
