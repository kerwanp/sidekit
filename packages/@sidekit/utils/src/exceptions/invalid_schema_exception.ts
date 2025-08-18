import z, { prettifyError } from "zod";
import { Exception } from "./exception.js";
import { relative } from "pathe";
import { fileURLToPath } from "node:url";

export class InvalidSchemaException extends Exception {
  constructor(path: string | URL, error: z.ZodError, options?: ErrorOptions) {
    const rel = relative(process.cwd(), fileURLToPath(path));
    super(`Invalid schema (${rel}):\n${prettifyError(error)}`, options);
  }
}
