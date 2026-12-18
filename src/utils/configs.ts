import 'dotenv/config'

export class Env {
    static APP_NAME = process.env.APP_NAME || "Fastify App"
    static PORT = process.env.PORT!
    static JWT_SECRET = process.env.JWT_SECRET!
    static DATABASE_URL = process.env.DATABASE_URL!
}