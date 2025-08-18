import fs from "node:fs/promises";
import { FileException } from "../exceptions/file_exception.js";

/**
 * Read a file from a path or url.
 *
 * @param path - path or url to the file.
 * @returns the file content in utf8.
 * @throws {FileException} The file cannot be read.
 */
export async function readFile(path: string | URL) {
  try {
    const content = await fs.readFile(path, "utf8");
    return content;
  } catch (e) {
    throw new FileException(path, "Cannot read file", {
      cause: e,
    });
  }
}
