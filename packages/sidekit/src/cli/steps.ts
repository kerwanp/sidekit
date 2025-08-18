import { log, multiselect, select, spinner } from "@clack/prompts";
import { SidekitPreset, SidekitRule } from "@sidekit/core/types";
import {
  AGENTS,
  flattenSidekit,
  generate,
  loadSidekit,
  Sidekit,
} from "@sidekit/core";
import { resolveRegistry } from "@sidekit/core/registry";
import { loadDatabase } from "@sidekit/search";
import { join } from "pathe";
import { ID } from "@sidekit/utils/id";
import { FileException } from "@sidekit/utils/exceptions";
import { loadSidekitJSON } from "@sidekit/config";
import { colors } from "./colors.js";

export const steps = {
  async loadSidekit(cwd: string) {
    const s = spinner();

    s.start("Loading dependencies");

    try {
      const kit = await loadSidekit(new ID(".", cwd, "link"));

      s.stop(`${kit.dependencies.length} dependency loaded`);

      return kit;
    } catch (e) {
      if (e instanceof FileException) {
        // TODO: Better error
        log.error("Sidekit is not initialized");
        process.exit(1);
      }

      throw e;
    }
  },
  async loadSidekitJSON(cwd: string) {
    const path = join(cwd, "sidekit.json");
    try {
      const config = await loadSidekitJSON(path);
      return config;
    } catch (e) {
      if (e instanceof FileException) {
        // TODO: Better error
        log.error("Sidekit is not initialized");
        process.exit(1);
      }

      throw e;
    }
  },
  async selectAgents() {
    const agents = await multiselect({
      message: "What coding agents do you use?",
      options: AGENTS.map((agent) => ({
        label: agent.name,
        value: agent.id,
      })),
    });

    if (typeof agents === "symbol") process.exit();
    return agents;
  },
  async selectKit() {
    const registry = await resolveRegistry();

    const selected = await select({
      message: "What kit do you want to add?",
      options: registry.kits.map((kit) => ({
        label: kit.name,
        description: kit.description,
        value: kit.id,
      })),
    });

    if (typeof selected === "symbol") process.exit();

    return selected;
  },
  async resolveKit(id: string, cwd: string) {
    const s = spinner();
    s.start(`Fetching clerk kit`);

    const kit = await loadSidekit(new ID(id, cwd, "registry"));

    s.stop(`Fetched clerk kit ✔`);

    return kit;
  },
  async selectPresets(presets: Record<string, SidekitPreset>) {
    const selected = await multiselect({
      message: "What preset do you want to add?",
      required: false,
      options: Object.entries(presets).map(([id, preset]) => ({
        label: preset.name,
        hint: preset.description,
        value: id,
      })),
    });

    if (typeof selected === "symbol") process.exit();

    return selected;
  },
  async selectRules(rules: SidekitRule[]) {
    const selected = await multiselect({
      message: "What rules do you want to add?",
      required: false,
      options: rules.map((rule) => ({
        label: rule.name,
        hint: rule.description,
        value: rule,
      })),
    });

    if (typeof selected === "symbol") process.exit();

    return selected;
  },
  async generate(cwd: string, kit: Sidekit) {
    const { rules } = flattenSidekit(kit);

    await generate({
      cwd,
      agents: kit.agents,
      rules: rules,
      mcps: {},
    });

    const agents = kit.agents.join(", ");

    log.step(colors.green(`Generated ${rules.length} rules ✔`));
    log.step(colors.green(`Configured ${1} MCP servers ✔`));

    await this.database.index(kit, cwd);
  },
  database: {
    clear(cwd: string) {
      const s = spinner();

      s.start("Emptying documentation database");

      const db = loadDatabase({
        filename: join(cwd, ".sidekit", "sidekit.db"),
      });

      s.stop("Empty database");

      db.clear();
    },
    async index(kit: Sidekit, cwd: string) {
      const s = spinner();

      const { docs } = flattenSidekit(kit);

      const db = loadDatabase({ filename: join(cwd, ".sidekit/database") });

      s.start("Indexing documents");

      await Promise.all(
        docs.map((doc) =>
          db.insert({
            id: doc.id.replaceAll("/", "-"),
            name: doc.name,
            description: doc.description ?? "",
            content: doc.content,
          }),
        ),
      );

      s.stop(colors.green(`${docs.length} documents indexed ✔`));
    },
  },
};
