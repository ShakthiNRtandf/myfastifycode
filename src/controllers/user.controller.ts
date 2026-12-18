import { FastifyRequest, FastifyReply } from "fastify";
import { getAllUsers, getUserById, registerUser } from "../services";
import { GetUserParams, RegisterBody } from "../types/users";

export const registerUserController = async (
  request: FastifyRequest<{ Body: RegisterBody }>,
  reply: FastifyReply,
) => {
  const user = await registerUser(request.server.prisma, request.body);

  return reply.status(201).send({
    statusCode: 201,
    message: "User registered successfully",
    data: user,
  });
};

export const getAllUsersController = async (
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  const users = await getAllUsers(request.server.prisma);

  return reply.status(200).send({
    statusCode: 200,
    message: "Users fetched successfully",
    data: users,
  });
};

export const getUserByIdController = async (
  request: FastifyRequest<{ Params: GetUserParams }>,
  reply: FastifyReply,
) => {
  const id = Number(request.params.id);

  const user = await getUserById(request.server.prisma, id);

  return reply.status(200).send({
    statusCode: 200,
    message: "User fetched successfully",
    data: user,
  });
};
