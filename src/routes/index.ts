import { FastifyPluginAsync } from "fastify";
import healthRoutes from "./health.route";
import v1Routes from "./v1";

const routes: FastifyPluginAsync = async (fastify) => {
  fastify.register(healthRoutes);

  fastify.register(
    async (api) => {
      api.register(v1Routes, { prefix: "/v1" });
    },
    { prefix: "/api" },
  );
};

export default routes;
