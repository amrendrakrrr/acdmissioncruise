import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import axe from "axe-core";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const base = new URL(process.env.BASE_URL || "http://127.0.0.1:3000");
const previewEntry = process.env.PREVIEW_ENTRY_FILE;
const qaDatabase = process.env.QA_DATABASE_URL;
const registry = JSON.parse(await readFile(new URL("../data/ugc-india.json", import.meta.url), "utf8"));
const curatedUgcIds = new Set(["8", "9", "10", "23", "484"]);
const newProfiles = registry.entries.filter(({ id }) => !curatedUgcIds.has(id));
const registryPaths = new Set(newProfiles.map(({ slug }) => `/universities/${slug}`));
const goa = newProfiles.find(({ name }) => name === "Goa University");
let browser;

async function workspace(viewport) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await context.newPage();
  if (previewEntry) {
    const entry = new URL((await readFile(previewEntry, "utf8")).trim());
    assert.equal(entry.origin, base.origin);
    try {
      await page.goto(entry.href, { waitUntil: "domcontentloaded" });
    } catch {
      throw new Error("The authenticated preview did not load.");
    }
    assert.equal(new URL(page.url()).origin, base.origin, "Vercel redirected to a different origin");
  }
  return { page, context, open: (path) => page.goto(new URL(path, base).href, { waitUntil: "domcontentloaded" }) };
}

before(async () => {
  const proxy = base.protocol === "https:" && process.env.HTTPS_PROXY;
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    proxy: proxy ? { server: proxy } : undefined,
  });
});

after(async () => {
  await browser?.close();
});

test("The sitemap includes every registry profile and representative routes render", async () => {
  const { page, context, open } = await workspace({ width: 1365, height: 900 });
  try {
    const response = await context.request.get(new URL("/sitemap.xml", base).href);
    assert.equal(response.status(), 200);
    const xml = await response.text();
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
    const routeSet = new Set(routes);
    assert.equal(routeSet.size, routes.length);
    assert.equal(routes.length, 48 + registryPaths.size);
    for (const profile of registryPaths) assert.ok(routeSet.has(profile), profile);
    const sampleTypes = ["Central university", "State university", "Deemed-to-be university", "State private university"];
    const representative = sampleTypes.map((type) => newProfiles.find((record) => record.type === type));
    const testedRoutes = [
      ...routes.filter((path) => !registryPaths.has(path)),
      ...new Set([...representative, goa].map(({ slug }) => `/universities/${slug}`)),
    ];
    const internal = new Set(["/search", "/universities?page=2", "/courses?page=2"]);
    for (const path of testedRoutes) {
      const result = await open(path);
      assert.equal(result?.status(), 200, path);
      await page.locator("main h1").waitFor();
      assert.equal(await page.locator("main h1").count(), 1, path);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      assert.equal(new URL(canonical).href, new URL(path, "https://admissioncruise.com").href);
      assert.equal(await page.getByRole("navigation", { name: "Main navigation" }).count(), 1);
      for (const link of await page.locator("a[href]").evaluateAll((anchors) => anchors.map((anchor) => anchor.href))) {
        const url = new URL(link);
        if (url.origin === base.origin && (!routeSet.has(url.pathname) || url.search || url.hash)) {
          internal.add(url.pathname + url.search + url.hash);
        }
      }
    }
    for (const path of internal) {
      const result = await context.request.get(new URL(path, base).href);
      assert.equal(result.status(), 200, path);
    }

    const missing = await open("/universities/unknown-institution");
    assert.equal(missing?.status(), 404);
    assert.match(await page.locator("main h1").innerText(), /couldn’t find/);
    const robots = await context.request.get(new URL("/robots.txt", base).href);
    assert.equal(robots.status(), 200);
    if (previewEntry) assert.match(await robots.text(), /Disallow: \/\s*$/m);
  } finally {
    await context.close();
  }
});

test("Keyboard autocomplete, directory filters, pagination, search and FAQs", async () => {
  const { page, context, open } = await workspace({ width: 1365, height: 900 });
  try {
    await open("/");
    const search = page.getByRole("combobox", { name: "Search universities, courses and locations" });
    await search.fill("IIT Bombay");
    await page.getByRole("option").filter({ hasText: "Indian Institute of Technology Bombay" }).waitFor();
    await search.press("ArrowDown");
    await search.press("Enter");
    await page.waitForURL("**/universities/iit-bombay");
    assert.match(await page.locator("h1").innerText(), /Technology Bombay/);

    await open("/universities");
    await page.getByRole("link", { name: "Next" }).click();
    await page.waitForURL("**/universities?page=2");
    const pages = Math.ceil((12 + newProfiles.length) / 12);
    assert.match(await page.getByRole("navigation", { name: "Results pages" }).innerText(), new RegExp(`Page 2 of ${pages}`));
    const universityFilters = page.getByRole("form", { name: "University filters" });
    await universityFilters.getByRole("combobox", { name: /^Location\b/ }).selectOption("Delhi");
    await universityFilters.getByRole("combobox", { name: /^Programme\b/ }).selectOption("bca");
    await universityFilters.getByRole("button", { name: "Apply filters" }).click();
    await page.waitForURL((url) => url.searchParams.get("course") === "bca");
    assert.equal(await page.locator("main article").count(), 2);
    await page.getByRole("link", { name: "Reset", exact: true }).click();
    await page.waitForURL("**/universities");
    await page.waitForFunction(() => document.querySelector("select[name=course]")?.value === "");

    await universityFilters.getByRole("combobox", { name: /^Location\b/ }).selectOption("Goa");
    await universityFilters.getByRole("combobox", { name: /^Institution type\b/ }).selectOption(goa.type);
    await universityFilters.getByRole("button", { name: "Apply filters" }).click();
    await page.waitForURL((url) => url.searchParams.get("location") === "Goa");
    assert.equal(new URL(page.url()).searchParams.get("course"), "");
    await page.getByRole("link", { name: goa.name, exact: true }).click();
    await page.waitForURL(`**/universities/${goa.slug}`);
    assert.ok(await page.getByRole("heading", { name: "University details" }).isVisible());
    assert.ok(await page.getByText(goa.address, { exact: true }).isVisible());
    assert.ok(await page.getByText(goa.status, { exact: true }).isVisible());
    assert.equal(await page.getByRole("link", { name: "UGC university directory" }).getAttribute("href"), registry.sourceUrl);

    await open("/");
    await search.fill(goa.name);
    await page.getByRole("option").filter({ hasText: goa.name }).waitFor();
    await search.press("ArrowDown");
    await search.press("Enter");
    await page.waitForURL(`**/universities/${goa.slug}`);

    await open("/courses");
    const courseFilters = page.getByRole("form", { name: "Course filters" });
    await courseFilters.getByLabel("Subject").selectOption("Management");
    await courseFilters.getByLabel("Sort by").selectOption("name");
    await courseFilters.getByRole("button", { name: "Apply filters" }).click();
    await page.waitForURL((url) => url.searchParams.get("sort") === "name");
    assert.deepEqual(await page.locator("main article h3").allTextContents(), ["B.Com", "BBA", "MBA"]);

    await open("/search?q=delhi");
    const searchFilters = page.getByRole("form", { name: "Search filters" });
    await searchFilters.getByLabel("Result type").selectOption("Location");
    await searchFilters.getByRole("button", { name: "Apply filters" }).click();
    await page.waitForURL((url) => url.searchParams.get("kind") === "Location");
    assert.equal(await page.locator(".result-list a").count(), 2);

    await open("/search?q=abcdefg-no-match");
    assert.equal(await page.getByRole("heading", { name: "No matches found" }).count(), 1);
    await open("/faqs");
    await page.getByText("How do I use AdmissionCruise?", { exact: true }).click();
    assert.equal(await page.locator("details[open]").count(), 1);
  } finally {
    await context.close();
  }
});

test("Responsive layout, mobile navigation, AI launcher, and accessibility", async () => {
  const routes = ["/", "/universities", "/universities/iit-bombay", `/universities/${goa.slug}`, "/courses", "/courses/bca", "/study-abroad", "/study-abroad/germany", "/scholarships", "/resources", "/counselling", "/contact"];
  for (const width of [390, 768, 1440]) {
    const { page, context, open } = await workspace({ width, height: 900 });
    try {
      const issues = [];
      page.on("pageerror", (error) => issues.push(error.message));
      for (const path of routes) {
        await open(path);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `horizontal overflow on ${path} at ${width}px`);
        if (width !== 768) {
          await page.evaluate(axe.source);
          const violations = await page.evaluate(async () => {
            const { violations } = await window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
            return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
          });
          assert.deepEqual(violations, [], `axe on ${path} at ${width}px: ${JSON.stringify(violations)}`);
        }
      }
      if (width === 390) {
        const menu = page.getByRole("button", { name: "Open navigation" });
        await menu.click();
        await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Courses" }).click();
        await page.waitForURL("**/courses");
        await menu.waitFor();
      }
      await page.getByRole("button", { name: "AI Counsellor", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "AdmissionCruise AI Counsellor" });
      await dialog.waitFor();
      assert.equal(await dialog.getByRole("link", { name: "Continue on WhatsApp" }).getAttribute("href"), "https://wa.me/917909004266");
      if (!process.env.LIVE_AI_TEST) assert.match(await dialog.innerText(), /AI Counsellor is temporarily unavailable/);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.deepEqual(issues, []);
    } finally {
      await context.close();
    }
  }
});

test("Lead data is private and missing services fail visibly", async () => {
  const { page, context, open } = await workspace({ width: 1365, height: 900 });
  try {
    const publicRead = await context.request.get(new URL("/api/leads", base).href);
    assert.equal(publicRead.status(), 405);
    assert.equal(publicRead.headers()["cache-control"], "no-store");
    if (!qaDatabase && !process.env.LIVE_AI_TEST) {
      await open("/counselling");
      assert.match(await page.locator("main").innerText(), /Online enquiries are temporarily unavailable/);
      const ai = await context.request.post(new URL("/api/chat", base).href, { data: { turns: [{ role: "user", content: "How do I compare courses?" }] } });
      assert.equal(ai.status(), 503);
    }
  } finally {
    await context.close();
  }
});

test("Consent, browser submission, persistence, concurrent deduplication and rate limits", { skip: !qaDatabase }, async () => {
  const dbUrl = new URL(qaDatabase);
  assert.equal(dbUrl.hostname, "127.0.0.1");
  assert.match(dbUrl.pathname, /qa/i);
  assert.equal(base.hostname, "127.0.0.1");

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: qaDatabase }) });
  const { page, context, open } = await workspace({ width: 900, height: 900 });
  const email = `navigator-qa-${randomUUID()}@example.invalid`;
  const phone = `000${String(Date.now()).slice(-9)}`;
  const payload = { name: "Synthetic QA", email, phone, location: "Test City", education: "Class 11–12", course: "BCA", source: "course-profile", context: "bca", consent: true };
  const endpoint = new URL("/api/leads", base).href;

  try {
    await db.requestQuota.deleteMany({ where: { key: { startsWith: "leads:" } } });
    assert.equal((await context.request.post(endpoint, { data: { ...payload, consent: false } })).status(), 400);
    assert.equal((await context.request.post(endpoint, { data: { ...payload, email: "invalid" } })).status(), 400);
    assert.equal((await context.request.post(endpoint, { data: payload, headers: { origin: "https://unrelated.example" } })).status(), 403);
    await open("/counselling?course=BCA&source=course-profile&context=bca");
    await page.getByLabel("Full name").fill(payload.name);
    await page.getByLabel("Email", { exact: true }).fill(email);
    await page.getByLabel("Phone with country code").fill(phone);
    await page.getByLabel("City or location").fill(payload.location);
    await page.getByLabel("Current education level").selectOption(payload.education);
    assert.equal(await page.getByLabel("Preferred programme").inputValue(), "BCA");
    await page.getByLabel("I agree to be contacted about this counselling enquiry.").check();
    const savedResponse = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/leads");
    await page.getByRole("button", { name: "Request counselling" }).click();
    const response = await savedResponse;
    assert.equal(response.status(), 202, await response.text());
    await page.getByText("Enquiry received.", { exact: true }).waitFor();
    const [saved] = await db.lead.findMany({ where: { email } });
    assert.ok(saved.consentAt);
    assert.equal(saved.source, "course-profile");
    assert.equal(saved.context, "bca");

    const another = { ...payload, email: `concurrent-${email}`, phone: `8${phone}` };
    const simultaneous = await Promise.all(Array.from({ length: 3 }, () => context.request.post(endpoint, { data: another })));
    for (const response of simultaneous) {
      assert.equal(response.status(), 202);
      assert.deepEqual(await response.json(), { success: true });
    }
    assert.equal(await db.lead.count({ where: { email: another.email } }), 1);
    const limited = await Promise.all(Array.from({ length: 5 }, () => context.request.post(endpoint, { data: another })));
    assert.equal(limited.filter((response) => response.status() === 429).length, 1);
    assert.equal(await db.lead.count({ where: { email: another.email } }), 1);
  } finally {
    await db.lead.deleteMany({ where: { email: { in: [email, `concurrent-${email}`] } } });
    await db.requestQuota.deleteMany({ where: { key: { startsWith: "leads:" } } });
    await context.close();
    await db.$disconnect();
  }
});

test("Live AI answers in English, Hindi and Hinglish with verified links", { skip: !process.env.LIVE_AI_TEST }, async () => {
  const { page, context, open } = await workspace({ width: 900, height: 900 });
  try {
    await open("/");
    await page.getByRole("button", { name: "AI Counsellor", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "AdmissionCruise AI Counsellor" });
    const prompts = [
      ["en", "What is the published tuition for the distance BCA at IGNOU?", /semester/i],
      ["hi", "इग्नू के दूरस्थ बीसीए की फीस क्या है? कृपया हिन्दी में उत्तर दें।", /[\u0900-\u097f]/],
      ["hinglish", "IGNOU distance BCA ki fees kitni hai? Hinglish mein batao.", /\b(hai|mein|ki|ka|per)\b/i],
    ];
    for (const [index, [language, question, languagePattern]] of prompts.entries()) {
      await dialog.getByLabel("Response language").selectOption(language);
      await dialog.getByLabel("Ask a question").fill(question);
      await dialog.getByRole("button", { name: "Send message" }).click();
      const reply = dialog.locator(".chat-message:not(.chat-message-user)").nth(index);
      await reply.waitFor({ timeout: 25000 });
      const text = await reply.innerText();
      assert.match(text, languagePattern);
      assert.match(text, /8,?300/);
      assert.ok(await reply.locator('a[href="/universities/ignou"]').count());
    }
  } finally {
    await context.close();
  }
});
