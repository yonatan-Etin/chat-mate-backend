import { z } from "zod";

const zEnvSchema = z.object({
  JWT_SECRET: z.string().min(16),
  PORT: z.coerce.number(),
  MONGO_URI: z.url(),
  USER_NAME: z.string().min(1),
  USER_PASSWORD: z.string().min(8).regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, "Password must contain at least one letter and one number"),
});

export const { JWT_SECRET, PORT, MONGO_URI, USER_NAME, USER_PASSWORD } = zEnvSchema.parse(process.env);
