import { FastifyRequest, FastifyReply } from "fastify";
import { getAllUsers, registerUser } from "../services";
import { Prisma } from "../generated/prisma/client";

interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

export const registerUserController = async (
  request: FastifyRequest<{ Body: RegisterBody }>,
  reply: FastifyReply,
) => {
  try {
    const user = await registerUser(request.server.prisma, request.body);

    return reply.sendSuccess({
      statusCode: 201,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_ALREADY_EXISTS") {
      return reply.sendError({
        statusCode: 409,
        message: "Email already exists",
      });
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return reply.sendError({
        statusCode: 409,
        message: "Email already exists",
      });
    }

    request.log.error(error);

    return reply.sendError({
      statusCode: 500,
      message: "Internal server error",
    });
  }
};

export const getAllUsersController = async (
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    const users = await getAllUsers();

    return reply.sendSuccess({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    request.log.error(error);

    return reply.sendError({
      message: "Failed to fetch users",
    });
  }
};
