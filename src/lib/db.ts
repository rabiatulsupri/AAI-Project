import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

declare global {
  // Reuse one client across hot reloads in development.
  var prismaClient: PrismaClient | undefined;
}

export function getDb(): PrismaClient {
  if (!globalThis.prismaClient) {
    const adapter = new PrismaBetterSqlite3({
      url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
    });
    globalThis.prismaClient = new PrismaClient({ adapter });
  }
  return globalThis.prismaClient;
}
