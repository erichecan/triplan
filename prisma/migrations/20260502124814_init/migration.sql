-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "budget" TEXT NOT NULL,
    "groupSize" INTEGER NOT NULL,
    "duration" INTEGER NOT NULL,
    "interests" TEXT[],
    "travelDate" TEXT,
    "name" TEXT,
    "wechat" TEXT,
    "phone" TEXT,
    "note" TEXT,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Route" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "duration" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "priceFrom" INTEGER NOT NULL,
    "highlights" TEXT[],
    "days" JSONB NOT NULL,
    "isHot" BOOLEAN NOT NULL DEFAULT false,
    "isNew" BOOLEAN NOT NULL DEFAULT false,
    "isGolf" BOOLEAN NOT NULL DEFAULT false,
    "coverImage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Route_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Route_slug_key" ON "Route"("slug");
