import { readFile, rename, rm, writeFile } from "node:fs/promises";

const origin = "https://www.ugc.gov.in";
const searchPage = `${origin}/universitydetails/university?type=MuOh4z0uqRaY2k8Ag10I0g==`;
const output = new URL("../data/ugc-india.json", import.meta.url);
const types = {
  Central: { label: "Central university", countId: "lblcentralcount" },
  State: { label: "State university", countId: "lblstate" },
  "Deemed to be Universities": { label: "Deemed-to-be university", countId: "lbldeemedcnt" },
  Private: { label: "State private university", countId: "lblprivatecnt" },
};

const text = (value) => typeof value === "string" ? value.normalize("NFC").replace(/\s+/gu, " ").trim() : "";

function website(value) {
  const candidate = text(value);
  if (!candidate || /\s/.test(candidate)) return undefined;
  try {
    const url = new URL(candidate.startsWith("www.") ? `https://${candidate}` : candidate);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password && !url.port &&
        /\.[a-z]{2,}$/i.test(url.hostname) && !/\.(?:local|test|invalid|example|localhost)$/i.test(url.hostname)) {
      return url.href;
    }
  } catch {
    // A malformed registry URL is omitted while the official directory link remains available.
  }
  return undefined;
}

function slug(name, id) {
  const prefix = name.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 82);
  return `${prefix || "university"}-ugc-${id}`;
}

async function get(url, headers = {}) {
  const response = await fetch(url, {
    headers: { "User-Agent": "AdmissionCruise university directory import", ...headers },
    signal: AbortSignal.timeout(35000),
  });
  if (!response.ok) throw new Error(`UGC returned HTTP ${response.status}`);
  return response;
}

const [homepage, directory] = await Promise.all([
  get(origin).then((response) => response.text()),
  get(`${origin}/universitydetails/Getuniversity_details?unitypeID=0`, {
    Accept: "application/json",
    Referer: searchPage,
    "X-Requested-With": "XMLHttpRequest",
  }).then((response) => response.json()),
]);

const previous = await readFile(output, "utf8").then(JSON.parse).catch((error) => {
  if (error.code === "ENOENT") return { entries: [] };
  throw error;
});
const previousSlugs = new Map(previous.entries.map(({ id, slug }) => [id, slug]));
const seen = new Set();
const counts = new Map();
if (!Array.isArray(directory.List)) throw new Error("UGC returned an unexpected directory format");

const entries = directory.List.map((row) => {
  const id = text(row.ID);
  const name = text(row.uni_name);
  const region = text(row.state);
  const category = text(row.uni_type);
  const type = Object.hasOwn(types, category) ? types[category] : undefined;
  const status = text(row.status);
  if (!/^\d+$/.test(id) || seen.has(id) || !name || !region || !type || !status) {
    throw new Error("UGC returned an incomplete or duplicate university record");
  }
  seen.add(id);
  counts.set(category, (counts.get(category) ?? 0) + 1);

  // Keep only the public institutional fields shown in the UGC directory.
  const postal = text(row.Zip);
  return {
    id,
    slug: previousSlugs.get(id) ?? slug(name, id),
    name,
    region,
    type: type.label,
    status,
    address: text(row.address) || undefined,
    postalCode: /^\d{6}$/.test(postal) ? postal : undefined,
    website: website(row.url),
  };
});

for (const [category, { countId }] of Object.entries(types)) {
  const published = homepage.match(new RegExp(`id="${countId}"[^>]*>\\s*([\\d,]+)\\s*</`))?.[1];
  if (!published || Number(published.replaceAll(",", "")) !== counts.get(category)) {
    throw new Error(`UGC directory and published counts disagree for ${category}. The previous snapshot was preserved.`);
  }
}

const fetchedOn = new Date().toISOString().slice(0, 10);
const snapshot = [
  "{",
  `  "fetchedOn": ${JSON.stringify(fetchedOn)},`,
  `  "sourceUrl": ${JSON.stringify(searchPage)},`,
  '  "entries": [',
  entries.map((entry) => `    ${JSON.stringify(entry)}`).join(",\n"),
  "  ]",
  "}",
  "",
].join("\n");
const temporary = new URL(`./ugc-india.${process.pid}.tmp`, output);
try {
  await writeFile(temporary, snapshot, "utf8");
  await rename(temporary, output);
} finally {
  await rm(temporary, { force: true });
}
console.log(`Imported ${entries.length} UGC university records and matched all four published category counts.`);
