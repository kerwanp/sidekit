import { loadSidekitJSON } from "@sidekit/config";
import { ID } from "@sidekit/utils/id";
import { loadRule } from "../rules/load_rule.js";
import { loadDoc } from "../docs/load_doc.js";
import { Sidekit } from "../types.js";

const cache = new Map<string, Sidekit>();

export async function loadSidekit(id: ID): Promise<Sidekit> {
  const existing = cache.get(id.href);
  if (existing) return existing;

  const config = await loadSidekitJSON(new URL("sidekit.json", `${id.href}/`));

  const rules = await Promise.all(
    config.rules.map(async (ruleId) => loadRule(new ID(ruleId, id, "link"))),
  );

  const docs = await Promise.all(
    config.docs.map(async (docId) => loadDoc(new ID(docId, id, "link"))),
  );

  const dependencies = await Promise.all(
    config.dependencies.map(async (depId) =>
      loadSidekit(new ID(depId, id, "registry")),
    ),
  );

  const sidekit: Sidekit = {
    agents: config.agents,
    id: id.id,
    name: config.name,
    description: config.description,
    rules,
    docs,
    mcps: config.mcps,
    dependencies,
  };

  cache.set(id.href, sidekit);

  return sidekit;
}
