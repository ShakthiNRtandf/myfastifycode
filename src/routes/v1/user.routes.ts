import { FastifyInstance } from "fastify";
import { getAllUsersController } from "../../controllers/user.controller";

export default async function userRoutes(
  fastify: FastifyInstance
) {
  fastify.get("/users", getAllUsersController);
}