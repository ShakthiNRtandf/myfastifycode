import { FastifyPluginAsync } from 'fastify';

const toMB = (bytes: number): string => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

const HealthResponseSchema = {
  type: 'object',
  properties: {
    status: { type: 'string' },
    service: { type: 'string' },
    timestamp: { type: 'string' },
    uptime: { type: 'string' },
    memory: {
      type: 'object',
      properties: {
        rss: { type: 'string' },
        heapUsed: { type: 'string' },
        heapTotal: { type: 'string' },
      },
    },
    db: { type: 'string' },
  },
} as const;

const healthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/health',
    {
      schema: {
        tags: ['Health'],
        response: {
          200: {
            ...HealthResponseSchema,
            description: 'Service is healthy',
          },
          503: {
            ...HealthResponseSchema,
            description: 'Service is degraded (database unreachable)',
          },
        },
      },
    },
    async (_req, reply) => {
      const mem = process.memoryUsage();
      let dbStatus: 'ok' | 'unreachable' = 'ok';

      try {
        await fastify.prisma.$queryRaw`SELECT 1`;
      } catch (err){
        console.log("Err ", err)
        dbStatus = 'unreachable';
      }

      const isHealthy = dbStatus === 'ok';

      return reply.status(isHealthy ? 200 : 503).send({
        status: isHealthy ? 'ok' : 'degraded',
        service: 'trust-engine-api',
        timestamp: new Date().toISOString(),
        uptime: `${process.uptime().toFixed(2)}s`,
        memory: {
          rss: toMB(mem.rss),
          heapUsed: toMB(mem.heapUsed),
          heapTotal: toMB(mem.heapTotal),
        },
        db: dbStatus,
      });
    }
  );
};

export default healthRoutes;
