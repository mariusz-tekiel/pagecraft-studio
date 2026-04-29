CREATE TABLE IF NOT EXISTS "Project" (
  "id"           TEXT NOT NULL PRIMARY KEY,
  "name"         TEXT NOT NULL,
  "slug"         TEXT NOT NULL UNIQUE,
  "industry"     TEXT NOT NULL,
  "description"  TEXT,
  "city"         TEXT,
  "phone"        TEXT,
  "email"        TEXT,
  "headline"     TEXT NOT NULL,
  "subheadline"  TEXT,
  "ctaText"      TEXT,
  "ctaLink"      TEXT,
  "primaryColor" TEXT NOT NULL DEFAULT 'blue',
  "style"        TEXT NOT NULL DEFAULT 'modern',
  "sections"     JSONB,
  "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Service" (
  "id"          TEXT NOT NULL PRIMARY KEY,
  "projectId"   TEXT NOT NULL REFERENCES "Project"("id") ON DELETE CASCADE,
  "title"       TEXT NOT NULL,
  "description" TEXT,
  "order"       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "Testimonial" (
  "id"        TEXT NOT NULL PRIMARY KEY,
  "projectId" TEXT NOT NULL REFERENCES "Project"("id") ON DELETE CASCADE,
  "author"    TEXT NOT NULL,
  "content"   TEXT NOT NULL,
  "rating"    INTEGER NOT NULL DEFAULT 5,
  "order"     INTEGER NOT NULL DEFAULT 0
);

SELECT tablename FROM pg_tables WHERE schemaname = 'public';
