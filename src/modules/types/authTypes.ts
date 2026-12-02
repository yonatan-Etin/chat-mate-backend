import { zLoginSchema } from "../schemas/authSchema.js";
import { z } from "zod";

export type LoginCredentials = z.infer<typeof zLoginSchema>;
