import { ID } from "@sidekit/utils/id";
import { loadMarkdown } from "@sidekit/utils/markdown";
import { DocMetadataSchema } from "./schema.js";
import { Doc } from "./types.js";

const cache = new Map<string, Doc>();

/**
 * Loads a rule from an id.
 *
 * @param id - the rule id.
 * @param path - the base path to resolve files, defaults to current working dir.
 */
export async function loadDoc(id: ID): Promise<Doc> {
  const exist = cache.get(id.href);
  if (exist) return exist;

  const markdown = await loadMarkdown(id, DocMetadataSchema);

  const rule: Doc = {
    id: id.pathname,
    name: markdown.attributes.name,
    description: markdown.attributes.description,
    content: markdown.content,
  };

  cache.set(id.href, rule);

  return rule;
}
