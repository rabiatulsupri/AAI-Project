-- CreateTable
CREATE TABLE "requests" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "requester_name" TEXT NOT NULL,
    "requester_email" TEXT NOT NULL,
    "organisation" TEXT NOT NULL,
    "preferred_topic" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "preferred_date" DATETIME NOT NULL,
    "attendees" INTEGER NOT NULL,
    "notes" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
