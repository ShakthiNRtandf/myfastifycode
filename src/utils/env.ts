import dotenv from "dotenv";
import path from "path";

const env = process.env.NODE_ENV || "development";

const envFiles: Record<string, string> = {
  development: ".env",
  stage: ".env.stage",
  production: ".env.production",
};

const result = dotenv.config({
  path: path.resolve(process.cwd(), envFiles[env]),
});

if (result.error) {
  throw result.error;
}