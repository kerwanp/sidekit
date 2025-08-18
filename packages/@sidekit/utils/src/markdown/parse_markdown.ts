import z from "zod";
import { InvalidSchemaException } from "../exceptions/invalid_schema_exception.js";
import fm from "front-matter";
import { MarkdownFile } from "./types.js";

/**
 * Parse a markdown file content.
 *
 * @param path - path of the markdown file for exceptions.
 * @param content - content of the markdown file.
 * @param schema - a zod schema to validate and parse the frontmatter data.
 * @returns the markdown content with the frontmatter attributes.
 * @throws {InvalidSchemaException} The frontmatter data does not match the schema.
 */
export async function parseMarkdown<T>(
  path: string | URL,
  content: string,
): Promise<MarkdownFile<T>>;
export async function parseMarkdown<T extends z.ZodType>(
  path: string | URL,
  content: string,
  schema: z.ZodType,
): Promise<MarkdownFile<z.infer<T>>>;
export async function parseMarkdown<T>(
  path: string | URL,
  content: string,
  schema?: z.ZodType,
): Promise<MarkdownFile<T>> {
  const markdown = (fm as any)(content);

  let attributes = markdown.attributes;

  if (schema) {
    try {
      attributes = schema.parse(markdown.attributes);
    } catch (e) {
      if (e instanceof z.ZodError) {
        throw new InvalidSchemaException(path, e);
      }

      throw e;
    }
  }

  return {
    attributes: attributes,
    content: markdown.body,
  };
}
