import type { Knex } from "knex";
import dotenv from "dotenv";
import env from "./src/config";

dotenv.config();

const config: { [key: string]: Knex.Config } = {
  development: {
    client: "postgresql",
    connection: {
      host: env.DB_HOST || "localhost",
      port: Number(env.DB_PORT) || 5432,
      database: env.DB_NAME || "postgres",
      user: env.DB_USER || "postgres",
      password: env.DB_PASSWORD || "postgres",
    },
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      tableName: "knex_migrations",
    },
  },
};

export default config;
