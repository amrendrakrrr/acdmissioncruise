import { courses, programmeName, universities, universityLocation } from "@/data/catalog";
import { destinations, resources, scholarships } from "@/data/guides";
import { normalize } from "@/lib/discovery";

export type ChatTurn = { role: "user" | "assistant"; content: string };
type Knowledge = { id: string; title: string; href: string; text: string; keywords: string };

const knowledge: Knowledge[] = [
  ...universities.map((u) => ({
    id: `university:${u.slug}`, title: u.name, href: `/universities/${u.slug}`,
    text: `${u.summary} ${universityLocation(u)}. ${u.type}. Eligibility: ${u.eligibility} Application: ${u.apply} Programmes: ${u.programmes.map((p) => `${programmeName(p)}${p.tuition ? ` (${p.tuition})` : ""}`).join(", ")}. ${u.fees ? "Official fee schedule is linked from the profile." : ""} ${u.registry ? `UGC registry status: ${u.registry.status}.` : ""} This is an independent listing.`,
    keywords: `${u.short} ${u.city} ${u.region} ${u.country} ${u.programmes.map(programmeName).join(" ")} ${u.fees ? "fees tuition budget" : ""}`,
  })),
  ...courses.map((c) => ({
    id: `course:${c.slug}`, title: `${c.name} — ${c.title}`, href: `/courses/${c.slug}`,
    text: `${c.level}, ${c.duration}. ${c.description} ${c.eligibility} Career pathways: ${c.careers.join(", ")}.`,
    keywords: `${c.slug} ${c.level} ${c.category} ${c.careers.join(" ")}`,
  })),
  ...destinations.map((d) => ({
    id: `destination:${d.slug}`, title: d.name, href: `/study-abroad/${d.slug}`,
    text: `${d.summary} ${d.programmes} ${d.application} ${d.budget} ${d.visa}`,
    keywords: `${d.code} study abroad visa international`,
  })),
  ...scholarships.map((s, i) => ({
    id: `scholarship:${i + 1}`, title: s.name, href: `/scholarships#opportunity-${i + 1}`, text: s.description,
    keywords: `${s.region} scholarship financial aid funding`,
  })),
  ...resources.map((r) => ({
    id: `resource:${r.slug}`, title: r.title, href: `/resources/${r.slug}`,
    text: `${r.summary} ${r.sections.map((s) => s.text).join(" ")}`,
    keywords: r.category,
  })),
];

const aliases: [RegExp, string][] = [
  [/एम\s*बी\s*ए|एमबीए|मेनेजमेंट|प्रबंधन/gu, " mba management "],
  [/बी\s*टेक|बीटेक|इंजीनियरिंग/gu, " btech engineering "],
  [/बी\s*सी\s*ए|बीसीए|कंप्यूटर|कम्प्यूटर/gu, " bca computing "],
  [/एल\s*एल\s*बी|कानून/gu, " llb law "],
  [/एम\s*बी\s*बी\s*एस|डॉक्टर|मेडिकल/gu, " mbbs medicine "],
  [/दिल्ली/gu, " delhi "], [/भारत|इंडिया/gu, " india "], [/मुंबई/gu, " mumbai "],
  [/इग्नू/gu, " ignou "], [/कनाडा/gu, " canada "], [/जर्मनी/gu, " germany "],
  [/ऑस्ट्रेलिया/gu, " australia "], [/अमेरिका|यूएसए/gu, " united states "], [/ब्रिटेन|यूके/gu, " united kingdom "],
  [/छात्रवृत्ति|स्कॉलरशिप|scholarships/gu, " scholarship "],
  [/फीस|शुल्क|खर्च|budget|costs?/gu, " fees budget "], [/विदेश|abroad/gu, " study abroad "],
  [/वीज़ा|वीजा/gu, " visa "], [/बारहवीं|class 12|12th/gu, " undergraduate "],
  [/\busa\b/gu, " united states "],
];
const weakTerms = new Set(["want", "need", "about", "have", "which", "from", "with", "what", "like", "know", "best", "kya", "kaun", "kaise", "liye", "hain", "batao", "karna", "mujhe", "mein", "mera", "fees", "budget", "study", "university", "universities", "course", "programmes", "programme", "compare"]);

function tokens(text: string) {
  let value = text.toLowerCase();
  for (const [pattern, replacement] of aliases) value = value.replace(pattern, replacement);
  return [...new Set(normalize(value).split(" ").filter((token) => token.length > 1))];
}

export function retrieve(turns: ChatTurn[]) {
  const recent = turns.filter((turn) => turn.role === "user").slice(-4);
  const latest = tokens(recent.at(-1)?.content ?? "");
  const history = tokens(recent.slice(0, -1).map((turn) => turn.content).join(" "));
  const ranked = knowledge.map((item) => {
    const header = new Set(tokens(`${item.title} ${item.keywords}`));
    const body = new Set(tokens(item.text));
    const score = (word: string) => (header.has(word) ? 5 : body.has(word) ? 2 : 0) * (weakTerms.has(word) ? 0.25 : 1);
    return { item, score: latest.reduce((sum, word) => sum + score(word) * 2, 0) + history.reduce((sum, word) => sum + score(word), 0) };
  });
  return ranked.filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 7).map(({ item }) => item);
}

export function redactContact(text: string) {
  return text.replace(/[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu, "[contact omitted]")
    .replace(/(?:\+?\d[\d .()-]{7,}\d)/g, (value) => value.replace(/\D/g, "").length >= 8 ? "[contact omitted]" : value);
}
