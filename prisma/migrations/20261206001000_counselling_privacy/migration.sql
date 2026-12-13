ALTER TABLE "Lead"
ADD COLUMN "location" TEXT,
ADD COLUMN "education" TEXT,
ADD COLUMN "source" TEXT,
ADD COLUMN "context" TEXT,
ADD COLUMN "consentAt" TIMESTAMP(3),
ADD COLUMN "consentVersion" TEXT;

CREATE INDEX "Lead_email_createdAt_idx" ON "Lead"("email", "createdAt");
CREATE INDEX "Lead_phone_createdAt_idx" ON "Lead"("phone", "createdAt");

CREATE TABLE "RequestQuota" (
    "key" TEXT NOT NULL,
    "hits" INTEGER NOT NULL,
    "expiresAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "RequestQuota_pkey" PRIMARY KEY ("key")
);

CREATE INDEX "RequestQuota_expiresAt_idx" ON "RequestQuota"("expiresAt");
