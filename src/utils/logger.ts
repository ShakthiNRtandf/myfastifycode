import pino from "pino";
import chalk from "chalk";
import { Env } from "./configs";

const ENV_MAP = {
  PRODUCTION: "PROD",
  DEVELOPMENT: "DEV",
  STAGE: "STAGE",
  LOCAL: "LOCAL",
} as const;

type ShortEnv = (typeof ENV_MAP)[keyof typeof ENV_MAP];

const rawEnv = process.env.NODE_ENV?.toUpperCase() ?? "LOCAL";

const env: ShortEnv =
  ENV_MAP[rawEnv as keyof typeof ENV_MAP] ?? "LOCAL";

const appName = Env.APP_NAME ?? "Fastify";

const destination = {
  write(message: string) {
    try {
      const log = JSON.parse(message);

      const time = new Date(Number(log.time ?? Date.now()))
        .toLocaleTimeString("en-GB", { hour12: false });

      const level =
        log.level >= 60
          ? chalk.bgRed.white("[FATAL]")
          : log.level >= 50
            ? chalk.red("[ERROR]")
            : log.level >= 40
              ? chalk.yellow("[WARN]")
              : log.level >= 30
                ? chalk.green("[INFO]")
                : chalk.gray("[DEBUG]");

      const timestamp = chalk.gray(`[${time}]`);
      const environment = chalk.yellow(`[${env}]`);
      const application = chalk.cyan(`[${appName}]`);

      const excludedFields = [
        "time",
        "level",
        "msg",
        "app",
        "env",
      ];

      const additionalFields = Object.fromEntries(
        Object.entries(log).filter(
          ([key]) => !excludedFields.includes(key),
        ),
      );

      const extra =
        Object.keys(additionalFields).length > 0
          ? ` ${JSON.stringify(additionalFields)}`
          : "";

      console.log(
        `${timestamp} ${environment} ${application} ${level} ${log.msg ?? ""}${extra}`,
      );
    } catch {
      console.log(message);
    }
  },
};

export const logger = pino(
  {
    level: "info",
    timestamp: pino.stdTimeFunctions.epochTime,
  },
  destination,
);