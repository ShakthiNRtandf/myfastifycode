import type { FastifyPluginAsync, FastifyReply } from "fastify";
import fp from "fastify-plugin";

interface SuccessResponseOptions {
  message: string;
  data?: unknown;
}

interface ErrorResponseOptions {
  message: string;
  errors?: unknown;
}

export const successResponse = ({
  message,
  data = null,
}: SuccessResponseOptions) => ({
  success: true,
  message,
  data,
});

export const errorResponse = ({
  message,
  errors = null,
}: ErrorResponseOptions) => ({
  success: false,
  message,
  errors,
});


interface SuccessOptions {
  message: string;
  data?: unknown;
  statusCode?: number;
}

interface ErrorOptions {
  message: string;
  errors?: unknown;
  statusCode?: number;
}

declare module "fastify" {
  interface FastifyReply {
    sendSuccess(options: SuccessOptions): FastifyReply;
    sendError(options: ErrorOptions): FastifyReply;
  }
}

export const responsePlugin: FastifyPluginAsync = fp(async (fastify) => {
  fastify.decorateReply("sendSuccess", function ({
    message,
    data,
    statusCode = 200,
  }: SuccessOptions) {
    return this.status(statusCode).send(
      successResponse({ message, data })
    );
  });

  fastify.decorateReply("sendError", function ({
    message,
    errors,
    statusCode = 500,
  }: ErrorOptions) {
    return this.status(statusCode).send(
      errorResponse({ message, errors })
    );
  });
});
