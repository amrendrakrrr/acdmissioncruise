# Configure the Global Navigator preview

Use the Vercel project `admissioncruise` and the Git branch `feature/admissioncruise-global-navigator`. Keep all new Vercel values scoped to that individual Preview branch. The existing project-wide database value also applies to production, so leave it as configured and add a branch-specific override. [Vercel branch-specific variables](https://vercel.com/docs/environment-variables/manage-across-environments)

## 1. Create an isolated Neon Free database

1. Sign in to the Neon Console and choose **New project** on the **Free** plan. Name it `admissioncruise-3-preview` and choose a region near the Vercel function region. Use this new project with an empty database. A child branch of an existing production project can inherit its data. [Neon projects](https://neon.com/docs/manage/projects) · [Neon Free plan](https://neon.com/pricing)
2. In the new project, select **Connect**. Select the new project’s default branch, the default database or an empty database you created, and its owner role. Disable **Connection pooling** and copy the direct PostgreSQL URL for the one-time migration. Enable **Connection pooling** and copy the pooled PostgreSQL URL for the Vercel app. Both URLs should refer to the same new database and retain the TLS settings supplied by Neon. Keep the values in a password manager or the service consoles. [Neon connection strings](https://neon.com/docs/connect/connect-from-any-app)
3. From a trusted terminal in the repository, run the commands below in Bash. The URL prompt hides the secret, and the verification command prints only the host and database name. Compare both with the new Neon project before running the migration. The migration only needs the direct URL in your terminal. [Prisma migrate deploy](https://www.prisma.io/docs/orm/reference/prisma-cli-reference#migrate-deploy)

   ```bash
   git switch feature/admissioncruise-global-navigator
   git pull --ff-only
   npm ci

   read -rsp 'Isolated Neon direct URL: ' DIRECT_DATABASE_URL
   printf '\n'
   export DIRECT_DATABASE_URL
   node -e 'const db = new URL(process.env.DIRECT_DATABASE_URL); console.log(db.hostname, db.pathname)'
   ```

   After confirming the host and database name, run the migrations.

   ```bash
   npx prisma migrate deploy
   npx prisma migrate status
   unset DIRECT_DATABASE_URL
   ```

   The empty database should receive both checked-in migrations and report **Database schema is up to date**.

## 2. Set the Vercel Preview variables

1. Open the **admissioncruise** project on Vercel. Go to **Settings → Environment Variables → Add New**.
2. For each variable below, select **Preview** and choose **Specific Git Branch → feature/admissioncruise-global-navigator**. Choose **Secret** for the pooled connection string and API key, or **Sensitive** if that is the label shown for your team. Choose **Config** for the other values. Existing Production values stay as configured. [Vercel environment variable types](https://vercel.com/changelog/environment-variables-now-use-config-and-secret-types)

| Name | Value |
| --- | --- |
| `DATABASE_URL` | The **pooled** PostgreSQL URL from the isolated Neon project |
| `AC_PREVIEW_DB_ISOLATED` | `1`, after the migrations pass |
| `OPENAI_API_KEY` | A restricted key from the dedicated OpenAI project, if you are enabling AI |
| `OPENAI_MODEL` | `gpt-4.1-nano` |
| `AC_CHAT_REQUESTS_PER_HOUR` | `8` per client network |
| `AC_CHAT_REQUESTS_PER_DAY` | `40` across the preview database |

3. Leave `DIRECT_DATABASE_URL` out of Vercel. The app connects through the pool, and the Prisma CLI reads the direct URL only during migrations.
4. Open **Deployments**, select the latest deployment on `feature/admissioncruise-global-navigator`, confirm the target is **Preview**, and choose **Redeploy**. The new build uses the saved variables. [Vercel environment management](https://vercel.com/docs/environment-variables/manage-across-environments)
5. Submit a synthetic enquiry in the protected preview. Check for the receipt in the browser and confirm the record in the **new** Neon project's Tables view. Submit the same contact and course again and confirm one record. Delete your synthetic QA record when finished.

## 3. Enable the lowest-cost supported OpenAI configuration

1. In the OpenAI API dashboard, create a dedicated project for this preview. Allow `gpt-4.1-nano` in the project’s model controls. Create a preview-only project key with write permission for the Responses endpoint and restrict unused endpoints where available. Save it as the branch’s `OPENAI_API_KEY` in Vercel. API calls require an API project with available credits or billing. [OpenAI API projects](https://help.openai.com/en/articles/9186755-managing-your-work-in-the-api-platform-with-projects) · [GPT-4.1 nano model](https://developers.openai.com/api/docs/models/gpt-4.1-nano)
2. Use the Vercel limits above. The server also caps output at **550 tokens per reply**, caps recent conversation input, retrieves from the local catalog, and makes one Responses API call per accepted request. Keeping the preview key private protects the application’s request limits.
3. For a provider-level ceiling, use OpenAI’s monthly **hard spend limit** on the dedicated preview project or API key. A $1 monthly limit is a reasonable starting point for this QA configuration. A project budget alert can supplement the cap. Follow the provider’s instructions in a trusted admin session and keep any Admin API key separate from the app. [OpenAI spend limits](https://developers.openai.com/api/docs/guides/spend-limits)
4. Redeploy only the Preview branch. Ask for the IGNOU distance BCA tuition and a link in English, Hindi, and Hinglish. Check the fee and citation against the university’s current programme page. The automated live-response test is documented in the repository README. [IGNOU distance BCA](https://www.ignou.ac.in/schools/programme/BCA_NEW)

**Illustrative estimate as of 7 December 2026.** GPT-4.1 nano lists **$0.10 per million input tokens**, **$0.025 per million cached input tokens**, and **$0.40 per million output tokens**. At 40 replies per day for 30 days, with 3,000 uncached input tokens and 550 output tokens per reply, model usage is about **$0.62 per month**. Actual input length and billing can vary. The cheaper GPT-5 nano is marked deprecated. [OpenAI pricing](https://developers.openai.com/api/docs/pricing) · [GPT-5 nano model status](https://developers.openai.com/api/docs/models/gpt-5-nano)
