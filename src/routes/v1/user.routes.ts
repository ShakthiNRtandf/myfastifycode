import { FastifyInstance } from "fastify";
import { getAllUsersController, registerUserController } from "../../controllers/";
import { getUserByIdController } from "../../controllers/user.controller";

export default async function userRoutes(
  fastify: FastifyInstance
) {
  fastify.get("/users", getAllUsersController);
  fastify.get("/users/:id", getUserByIdController);

  fastify.post(
    "/user-register",
    {
      schema: {
        body: {
          type: "object",
          required: ["name", "email", "password"],
          additionalProperties: false,
          properties: {
            name: {
              type: "string",
              minLength: 2,
              maxLength: 100,
            },
            email: {
              type: "string",
              format: "email",
            },
            password: {
              type: "string",
              minLength: 8,
            },
          },
        },
      },
    },
    registerUserController
  );
}