import { FastifyRequest, FastifyReply } from "fastify";
import { getAllUsers } from "../services";

export const getAllUsersController = async (
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    const users = await getAllUsers();

    return reply.status(200).send({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    request.log.error(error);

    return reply.status(500).send({
      success: false,
      message: "Failed to fetch users",
    });
  }
};
