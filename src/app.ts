import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import routes from "./routes";
import { dbPlugin, responsePlugin } from "./plugins";

const app = Fastify({
  logger: true,
});

app.register(cors);
app.register(helmet);
app.register(dbPlugin);
app.register(routes);
app.register(responsePlugin);

app.setErrorHandler((error: any, request, reply) => {
  if ("validation" in error && Array.isArray((error as any).validation)) {
    const validationIssues = (error as any).validation;
    const errors = validationIssues.map(
      (issue: { instancePath: string; message: string }) => ({
        field: issue.instancePath.substring(1),
        message: issue.message,
      }),
    );
    reply.status(422).send({
      message: "Please pass all mandatory fields.",
      errors,
    });
  }
});
export default app;
