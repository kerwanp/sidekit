import { relative } from "pathe";
import { Exception } from "./exception.js";
import { fileURLToPath } from "node:url";

export class FileException extends Exception {
  constructor(path: string | URL, message: string, options?: ErrorOptions) {
    const rel = relative(process.cwd(), fileURLToPath(path));

    super(`File exception (${rel}): ${message}`, options);
  }
}
