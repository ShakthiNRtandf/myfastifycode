import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import routes from "./routes";
import { dbPlugin } from "./plugins";
import { errorHandler, logger } from "./utils";

const app = Fastify({
  loggerInstance: logger,
});

app.register(cors);
app.register(helmet);
app.register(dbPlugin);

app.setErrorHandler(errorHandler);

app.register(routes);

export default app;
