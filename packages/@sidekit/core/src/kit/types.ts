import z from "zod";
import { KitConfigSchema } from "./schemas.js";

export type KitConfig = z.infer<typeof KitConfigSchema>;
