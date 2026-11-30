import { PrismaClient } from '@prisma/client';

/**
 * Client Prisma partagé — évite la multiplication des connexions en
 * développement (rechargement à chaud) tout en restant unique en production.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
