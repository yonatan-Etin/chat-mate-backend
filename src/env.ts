import "dotenv/config";
import { z } from "zod";

const zEnvSchema = z.object({
  JWT_SECRET: z.string().min(16),
  PORT: z.coerce.number(),
  MONGO_URI: z.url(),
  BOT_API_KEY: z.string().min(16),
});

export const { JWT_SECRET, PORT, BOT_API_KEY, MONGO_URI } = zEnvSchema.parse(process.env);
