import { FastifyPluginAsync } from 'fastify';

const v1Routes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', async () => {
    return { status: 'ok', version: 'v1' };
  });

};

export default v1Routes;
