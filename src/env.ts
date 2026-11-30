import { z } from "zod";

const zEnvSchema = z.object({
  JWT_SECRET: z.string().min(16),
  PORT: z.coerce.number(),
  MONGO_URI: z.url(),
});

export const { JWT_SECRET, PORT, MONGO_URI } = zEnvSchema.parse(process.env);
