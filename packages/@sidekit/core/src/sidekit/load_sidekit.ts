import { loadSidekitJSON } from "@sidekit/config";
import { ID } from "@sidekit/utils/id";
import { loadRule } from "../rules/load_rule.js";

export type Sidekit = {
  id: string;
  rules: any;
  dependencies: Sidekit[];
};

const cache = new Map<string, Sidekit>();

export async function loadSidekit(id: ID): Promise<Sidekit> {
  const existing = cache.get(id.href);
  if (existing) return existing;

  const config = await loadSidekitJSON(new URL("sidekit.json", `${id.href}/`));

  const rules = await Promise.all(
    config.rules.map(async (ruleId) => loadRule(new ID(ruleId, id, "link"))),
  );

  const dependencies = await Promise.all(
    config.dependencies.map(async (depId) =>
      loadSidekit(new ID(depId, id, "registry")),
    ),
  );

  const sidekit: Sidekit = {
    id: id.id,
    rules,
    dependencies,
  };

  cache.set(id.href, sidekit);

  return sidekit;
}
