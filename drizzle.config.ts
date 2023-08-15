import type { Config } from "drizzle-kit";
import "dotenv/config";

export default {
  schema: "./src/db/schema.ts",
  driver: "mysql2",
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
    // host: process.env.DATABASE_HOST!,
    // user: process.env.DATABASE_USERNAME,
    // password: process.env.DATABASE_PASSWORD,
    database: "vfi-1",
  },
  verbose: true,
  strict: true,
} satisfies Config;
