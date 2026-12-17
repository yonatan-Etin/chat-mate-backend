import { z } from "zod";

export const zLoginSchema = z.object({
  userName: z.string().min(1),
  password: z.string().min(1),
});
