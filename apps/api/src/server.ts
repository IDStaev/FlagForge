import Fastify from 'fastify';
import { prisma } from '@flagforge/db';
import type { HealthResponse } from '@flagforge/shared';

const app = Fastify({ logger: true });

app.get('/api/v1/healthz', async (request): Promise<HealthResponse> => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', db: 'ok' };
  } catch (error) {
    request.log.error(error, 'database check failed');
    return { status: 'ok', db: 'down' };
  }
});

await app.listen({ port: 3000 });
