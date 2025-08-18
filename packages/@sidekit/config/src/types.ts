import z from "zod";
import { SidekitJsonSchema } from "./schema.js";

export type SidekitJson = z.infer<typeof SidekitJsonSchema>;
