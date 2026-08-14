import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const BUILD_PLACEHOLDER_URL = "postgresql://postgres:postgres@127.0.0.1:5432/postgres";

function ensureDatabaseUrl() {
  if (!process.env.DATABASE_URL?.trim()) {
    process.env.DATABASE_URL = BUILD_PLACEHOLDER_URL;
  }
}

function createPrisma() {
  ensureDatabaseUrl();
  return new PrismaClient();
}

function getPrisma() {
  const cached = globalForPrisma.prisma;
  if (cached && typeof cached.category?.findMany === "function") {
    return cached;
  }
  const client = createPrisma();
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  return client;
}

export const prisma = getPrisma();
