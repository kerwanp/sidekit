import { intro } from "@clack/prompts";
import { defineCommand } from "citty";
import { steps } from "../steps.js";
import { join } from "pathe";
import { writeSidekitJSON } from "@sidekit/config";
import { colors } from "../colors.js";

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
    intro(colors.bgPrimary(` sidekit add `));

    const path = join(args.cwd, "sidekit.json");

    const config = await steps.loadSidekitJSON(args.cwd);

    const name = "adonisjs";

    await steps.resolveKit(name, args.cwd);

    config.dependencies.push(name);

    await writeSidekitJSON(path, config);

    const kit = await steps.loadSidekit(args.cwd);

    await steps.generate(args.cwd, kit);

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
