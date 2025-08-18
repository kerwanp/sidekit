import { readFile } from "../files/read_file.js";
import z from "zod";
import { MarkdownFile } from "./types.js";
import { parseMarkdown } from "./parse_markdown.js";

/**
 * Read a markdown file from a path or url.
 *
 * @param path - path or url to the markdown file.
 * @param schema - a zod schema to validate and parse the frontmatter data.
 * @returns the markdown content with the frontmatter attributes.
 * @throws {InvalidSchemaException} The frontmatter data does not match the schema.
 */
export async function readMarkdown<T>(
  path: string | URL,
): Promise<MarkdownFile<T>>;
export async function readMarkdown<T extends z.ZodType>(
  path: string | URL,
  schema: z.ZodType,
): Promise<MarkdownFile<z.infer<T>>>;
export async function readMarkdown<T>(
  path: string | URL,
  schema?: z.ZodType,
): Promise<MarkdownFile<T>> {
  const content = await readFile(path);

  if (schema) {
    return parseMarkdown(path, content, schema) as Promise<MarkdownFile<T>>;
  }

  return parseMarkdown(path, content) as Promise<MarkdownFile<T>>;
}
