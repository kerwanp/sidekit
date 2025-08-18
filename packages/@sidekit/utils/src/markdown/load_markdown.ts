import z from "zod";
import { MarkdownFile } from "./types.js";
import { parseMarkdown } from "./parse_markdown.js";
import { loadFile } from "../files/load_file.js";

/**
 * Read a markdown file from a path or url.
 *
 * @param path - path or url to the markdown file.
 * @param schema - a zod schema to validate and parse the frontmatter data.
 * @returns the markdown content with the frontmatter attributes.
 * @throws {InvalidSchemaException} The frontmatter data does not match the schema.
 */
export async function loadMarkdown<T>(
  path: string | URL,
): Promise<MarkdownFile<T>>;
export async function loadMarkdown<T extends z.ZodType>(
  path: string | URL,
  schema: T,
): Promise<MarkdownFile<z.infer<T>>>;
export async function loadMarkdown<T>(
  path: string | URL,
  schema?: z.ZodType,
): Promise<MarkdownFile<T>> {
  const content = await loadFile(path);

  if (schema) {
    return parseMarkdown(path, content, schema) as Promise<MarkdownFile<T>>;
  }

  return parseMarkdown(path, content) as Promise<MarkdownFile<T>>;
}
