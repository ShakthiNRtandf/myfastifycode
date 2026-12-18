import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const errorHandler = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  request.log.error(error);

  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      message: error.message,
      statusCode: error.statusCode,
      errors: error.validation,
    });
  }

  if (error.validation) {
    return reply.status(400).send({
      message: "Validation failed",
      statusCode: 400,
      errors: error.validation,
    });
  }

  return reply.status(500).send({
    message: "Internal server error",
    statusCode: 500,
  });
};
