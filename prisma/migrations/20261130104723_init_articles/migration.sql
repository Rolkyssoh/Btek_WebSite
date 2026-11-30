-- CreateTable
CREATE TABLE "articles" (
    "id" TEXT NOT NULL,
    "translationKey" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "categoryKey" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "author" TEXT NOT NULL,
    "readingTime" INTEGER NOT NULL,
    "image" TEXT NOT NULL,
    "imageAlt" TEXT NOT NULL,
    "seoTitle" TEXT NOT NULL,
    "seoDescription" TEXT NOT NULL,
    "demo" BOOLEAN NOT NULL DEFAULT true,
    "draft" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "articles_locale_draft_date_idx" ON "articles"("locale", "draft", "date");

-- CreateIndex
CREATE UNIQUE INDEX "articles_translationKey_locale_key" ON "articles"("translationKey", "locale");

-- CreateIndex
CREATE UNIQUE INDEX "articles_locale_slug_key" ON "articles"("locale", "slug");
