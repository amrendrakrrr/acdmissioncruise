# AdmissionCruise Global Navigator

Next.js App Router, React and TypeScript power the public site. The same maintained catalogs in `data/catalog.ts` and `data/guides.ts` feed the directory, search and AI retrieval. Record an official source for each material claim. Leave uncertain facts out of the listing. Profile images under `public/campuses` are credited with their licences on cards and profile pages.

## University registry

The Indian university directory combines curated profiles with a checked-in [University Grants Commission snapshot](data/ugc-india.json). The snapshot covers all four university categories published in the UGC directory on its capture date. It records names, states or union territories, reported UGC status, and public institutional address, PIN code and website when available. Existing curated profiles retain their programme information and URLs. Programme fees and eligibility still require university sources. [UGC university directory](https://www.ugc.gov.in/universitydetails/university?type=MuOh4z0uqRaY2k8Ag10I0g==)

Run `npm run import:ugc` to refresh the snapshot from UGC. The importer checks each category count against the UGC homepage, preserves slugs by record ID, and replaces the checked-in snapshot only after validation. Review the resulting diff on the development branch and run the browser tests before deployment.

## Local development

Use Node 24 and the checked-in npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

The public catalog works without integrations. A PostgreSQL database enables counselling submissions and persistent request limits. Follow the [isolated Neon and Vercel preview guide](docs/preview-setup.md) for branch-specific setup.

| Server variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled PostgreSQL connection for the app. |
| `DIRECT_DATABASE_URL` | Direct PostgreSQL connection used by the local Prisma CLI for migrations. The CLI falls back to `DATABASE_URL` for local development. |
| `AC_PREVIEW_DB_ISOLATED` | Set to `1` on Preview once its `DATABASE_URL` points to an isolated database. A shared Preview and Production variable is unsafe for test writes. |
| `OPENAI_API_KEY` | Credentials for the OpenAI Responses API. Keep in Vercel Preview variables for preview testing. |
| `OPENAI_MODEL` | Optional model override. Default is `gpt-4.1-mini`. |
| `AC_CHAT_REQUESTS_PER_HOUR`, `AC_CHAT_REQUESTS_PER_DAY` | Optional per-network and overall usage limits. Defaults are 14/hour and 150/day. |
| `AC_RATE_LIMIT_SECRET` | Optional secret for hashing network identifiers. Defaults to the existing database secret. |

Run `npx prisma migrate deploy` with the **isolated** database selected. For an existing database that already has the original `Lead` table and no migration history, first confirm its schema matches the baseline migration. Mark that baseline as applied with `npx prisma migrate resolve --applied 20261206000000_baseline_leads` and apply the remaining migration. Production migrations require separate release approval.

## Counselling operations

Use an authorised database session or Prisma Studio on a trusted localhost to review `Lead` records. Filter by status, date, source or programme. The schema retains the original `status`, `counsellor` and `notes` fields for follow-up. There is no public lead list. Apply the company’s retention process to student data and routinely delete expired `RequestQuota` rows using the indexed `expiresAt` field. Counselling form payloads and chat transcripts are excluded from application logs.

## Functional checks

Start the application with `npm run dev` or `npm run start`, then run `CHROMIUM_PATH=/path/to/chromium npm test`. If no executable override is given, use the Chromium version installed for Playwright. `BASE_URL` defaults to `http://127.0.0.1:3000`. For deployment protection, `PREVIEW_ENTRY_FILE` points to a private file containing an authorised preview entry URL. Keep it outside the repo.

Set `QA_DATABASE_URL` for the disposable loopback database used by a separate app instance to run the lead persistence suite. The test rejects a database or app host other than `127.0.0.1`. Set `LIVE_AI_TEST=1` only when an authorised test environment has an OpenAI key and you intend to run the three billable response checks. The static catalog, browser and service-unavailable checks otherwise run without a provider key.
