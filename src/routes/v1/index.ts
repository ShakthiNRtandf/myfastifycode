import { FastifyInstance } from "fastify";
import userRoutes from "./user.routes";

export default async function v1Routes(fastify: FastifyInstance) {
  fastify.register(
    async (api) => {
      api.register(userRoutes, { prefix: "/v1" });
    },
    { prefix: "/api" },
  );
}
