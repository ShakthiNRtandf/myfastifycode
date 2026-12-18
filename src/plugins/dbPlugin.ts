import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { prisma } from "../lib/prisma";

export const dbPlugin: FastifyPluginAsync = fp(async (fastify) => {
  await prisma.$connect();

  fastify.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
});
