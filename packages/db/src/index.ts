import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env in the repo root.');
}

const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 3000 });

export const prisma = new PrismaClient({ adapter });
