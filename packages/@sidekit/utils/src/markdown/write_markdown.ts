import { stringifyYAML } from "confbox";
import z from "zod";
import { writeFile } from "../files/write_file.js";
import { InvalidSchemaException } from "../exceptions/invalid_schema_exception.js";
import { format } from "prettier";

/**
 * Write a markdown file at a path or url.
 * The content is automatically formatted using prettier.
 *
 * @param schema - a zod schema to validate and parse the config.
 * @throws {InvalidSchemaException} The config does not match the schema.
 */
export async function writeMarkdown<T>(
  path: string | URL,
  content: string,
  attributes: T,
): Promise<void>;
export async function writeMarkdown<T extends z.ZodType>(
  path: string | URL,
  attributes: z.infer<T>,
  content: string,
  schema: T,
): Promise<void>;
export async function writeMarkdown(
  path: string | URL,
  attributes: any,
  content: string,
  schema?: z.ZodType,
): Promise<void> {
  let parsed = attributes;

  if (schema) {
    try {
      parsed = schema.parse(attributes);
    } catch (e) {
      if (e instanceof z.ZodError) {
        throw new InvalidSchemaException(path, e);
      }

      throw e;
    }
  }

  const output = await format(
    ["---", stringifyYAML(parsed), "---", content].join("/"),
  );

  await writeFile(path, output);

  return parsed;
}
