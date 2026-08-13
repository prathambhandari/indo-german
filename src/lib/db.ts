import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrisma() {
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
