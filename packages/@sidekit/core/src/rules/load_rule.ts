import { ID } from "@sidekit/utils/id";
import { loadMarkdown } from "@sidekit/utils/markdown";
import { RuleMetadataSchema } from "./schema.js";
import { Rule } from "./types.js";

export type LoadRuleOptions = {
  path: string;
  id: string;
};

const cache = new Map<string, Rule>();

/**
 * Loads a rule from an id.
 *
 * @param id - the rule id.
 * @param path - the base path to resolve files, defaults to current working dir.
 */
export async function loadRule(id: ID): Promise<Rule> {
  const exist = cache.get(id.href);
  if (exist) return exist;

  const markdown = await loadMarkdown(id, RuleMetadataSchema);
  const rule: Rule = {
    id: id.id,
    name: markdown.attributes.name,
    description: markdown.attributes.description,
    parent: markdown.attributes.parent,
    content: markdown.content,
  };

  cache.set(id.href, rule);

  return rule;
}
