import { discover } from "@/lib/discovery";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().slice(0, 140) ?? "";
  const items = query.length > 1
    ? discover(query).slice(0, 7).map(({ title, kind, description, href }) => ({ title, kind, description, href }))
    : [];
  return Response.json(items, { headers: { "Cache-Control": "public, s-maxage=300" } });
}
