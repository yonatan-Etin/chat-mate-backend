import "dotenv/config";
import { z } from "zod";

const zEnvSchema = z.object({
  JWT_SECRET: z.string().min(16),
  PORT: z.coerce.number(),
  MONGO_URI: z.url(),
  BOT_API_KEY: z.string().min(16),
  USER_NAME: z.string().min(1),
  USER_PASSWORD: z.string().min(8).regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/),
});

export const { JWT_SECRET, PORT, BOT_API_KEY, MONGO_URI, USER_NAME, USER_PASSWORD } = zEnvSchema.parse(process.env);
