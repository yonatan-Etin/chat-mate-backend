import { zLoginSchema } from "../schemas/authSchema";
import { z } from "zod";

export type LoginCredentials = z.infer<typeof zLoginSchema>;
