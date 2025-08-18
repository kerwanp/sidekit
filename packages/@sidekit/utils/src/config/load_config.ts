import { parseJSON } from "confbox";
import z from "zod";
import { InvalidSchemaException } from "../exceptions/invalid_schema_exception.js";
import { loadFile } from "../files/load_file.js";

/**
 * Read a remote or local config file from a path or url.
 *
 * @param path - path or url to the config file.
 * @param schema - a zod schema to validate and parse the config.
 * @returns the file content in utf8.
 * @throws {InvalidSchemaException} The config does not match the schema.
 */
export async function loadConfig<T>(path: string | URL): Promise<T>;
export async function loadConfig<T extends z.ZodType>(
  path: string | URL,
  schema: T,
): Promise<z.infer<T>>;
export async function loadConfig<T>(
  path: string | URL,
  schema?: z.ZodType,
): Promise<T> {
  const content = await loadFile(path);
  const json = parseJSON<T>(content);

  if (schema) {
    try {
      const parsed = schema.parse(json);
      return parsed as T;
    } catch (e) {
      if (e instanceof z.ZodError) {
        throw new InvalidSchemaException(path, e);
      }

      throw e;
    }
  }

  return json;
}
