import Fastify from 'fastify';
import type { HealthResponse } from '@flagforge/shared';

const app = Fastify({ logger: true });

// db is hardcoded until packages/db exists
app.get('/api/v1/healthz', (): HealthResponse => ({ status: 'ok', db: 'down' }));

await app.listen({ port: 3000 });
