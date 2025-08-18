import { parseJSON } from "confbox";
import { readFile } from "../files/read_file.js";
import z from "zod";
import { InvalidSchemaException } from "../exceptions/invalid_schema_exception.js";

/**
 * Read a config file from a path or url.
 *
 * @param path - path or url to the config file.
 * @param schema - a zod schema to validate and parse the config.
 * @returns the file content in utf8.
 * @throws {InvalidSchemaException} The config does not match the schema.
 */
export async function readConfig<T>(path: string | URL): Promise<T>;
export async function readConfig<T extends z.ZodType>(
  path: string | URL,
  schema: T,
): Promise<z.infer<T>>;
export async function readConfig<T>(
  path: string | URL,
  schema?: z.ZodType,
): Promise<T> {
  const content = await readFile(path);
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
