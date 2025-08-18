import { Rule } from "./types.js";

export function groupRules(rules: Rule[]) {
  const global: Rule[] = [];
  const groups: Record<string, Rule[]> = {};

  for (const rule of rules) {
    if (!rule.parent) {
      global.push(rule);
      continue;
    }

    const o = groups[rule.parent] ?? [];
    o.push(rule);
    groups[rule.parent] = o;
  }

  return { global, groups };
}
