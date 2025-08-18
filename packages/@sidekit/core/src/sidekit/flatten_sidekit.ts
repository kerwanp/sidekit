import { Doc } from "../docs/types.js";
import { Rule } from "../rules/types.js";
import { Sidekit } from "../types.js";

export function flattenSidekit(kit: Sidekit) {
  const rules: Rule[] = kit.rules;
  const docs: Doc[] = kit.docs;

  for (const dep of kit.dependencies) {
    const flatten = flattenSidekit(dep);

    rules.push(...flatten.rules);
    docs.push(...flatten.docs);
  }

  return {
    rules,
    docs,
  };
}
