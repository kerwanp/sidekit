import z, { prettifyError } from "zod";
import { Exception } from "./exception.js";
import { relative } from "pathe";
import { fileURLToPath } from "node:url";

// TODO: Move toRelative as util
export class InvalidSchemaException extends Exception {
  constructor(path: string | URL, error: z.ZodError, options?: ErrorOptions) {
    const rel = InvalidSchemaException.toRelative(path);

    super(`Invalid schema (${rel}):\n${prettifyError(error)}`, options);
  }

  static toRelative(path: string | URL) {
    if (typeof path === "string") {
      return relative(process.cwd(), path);
    }

    if (path.protocol === "file:") {
      return relative(process.cwd(), fileURLToPath(path));
    }

    return path.href;
  }
}
