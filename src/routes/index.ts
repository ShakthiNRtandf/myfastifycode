import { FastifyPluginAsync } from "fastify";
import healthRoutes from "./health.route";
import v1Routes from "./v1";

const routes: FastifyPluginAsync = async (fastify) => {
  fastify.register(healthRoutes);
  fastify.register(v1Routes);
};

export default routes;
