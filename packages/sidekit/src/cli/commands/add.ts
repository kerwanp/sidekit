import { intro } from "@clack/prompts";
import { defineCommand } from "citty";
import color from "picocolors";
import { steps } from "../steps.js";
import { join } from "pathe";
import { loadSidekitJSON, writeSidekitJSON } from "@sidekit/config";

export default defineCommand({
  meta: {
    name: "add",
    description: "Add new rules to your configuration",
  },
  args: {
    name: {
      type: "positional",
      description: "The name of the kit",
      required: false,
    },
    cwd: {
      type: "string",
      required: false,
    },
  },
  async run({ args }) {
    intro(color.bgBlackBright(` sidekit add `));

    const path = join(args.cwd, "sidekit.json");

    const config = await loadSidekitJSON(path);

    const name = args.name ?? (await steps.selectKit());

    await steps.resolveKit(name, args.cwd);

    config.dependencies.push(name);

    await writeSidekitJSON(path, config);

    // config.rules.push(...rules.map((rule) => `${name}:${rule.id}`));
    // config.presets.push(...presets.map((preset) => `${name}:${preset}`));
    //
    // await updateSidekitConfig({
    //   cwd: args.cwd,
    //   config,
    // });
    //
    // await steps.generate(args.cwd, config);
  },
});
