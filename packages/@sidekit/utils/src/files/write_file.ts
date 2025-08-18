import fs from "node:fs/promises";
import { FileException } from "../exceptions/file_exception.js";

/**
 * Writes data to a file, replacing the file if it already exists.
 *
 * @param path - path or url to the file.
 * @param content - file content to be written.
 * @throws {FileException} The file cannot be written.
 */
export async function writeFile(path: string | URL, content: string) {
  try {
    await fs.writeFile(path, content);
  } catch (e) {
    throw new FileException(path, "Cannot write file", {
      cause: e,
    });
  }
}
