import { stringifyJSON } from "confbox";
import z from "zod";
import { writeFile } from "../files/write_file.js";
import { InvalidSchemaException } from "../exceptions/invalid_schema_exception.js";
import { format } from "prettier";
import { fileURLToPath } from "node:url";

/**
 * Write a config file at a path or url.
 * The content is automatically formatted using prettier.
 *
 * @param schema - a zod schema to validate and parse the config.
 * @throws {InvalidSchemaException} The config does not match the schema.
 */
export async function writeConfig<T>(
  path: string | URL,
  config: T,
): Promise<void>;
export async function writeConfig<T extends z.ZodType>(
  path: string | URL,
  config: z.infer<T>,
  schema: T,
): Promise<void>;
export async function writeConfig(
  path: string | URL,
  config: any,
  schema?: z.ZodType,
): Promise<void> {
  let json = config;

  if (schema) {
    try {
      json = schema.parse(config);
    } catch (e) {
      if (e instanceof z.ZodError) {
        throw new InvalidSchemaException(path, e);
      }

      throw e;
    }
  }

  await writeFile(
    path,
    await format(stringifyJSON(json), {
      filepath: path instanceof URL ? fileURLToPath(path) : path,
    }),
  );

  return json;
}
