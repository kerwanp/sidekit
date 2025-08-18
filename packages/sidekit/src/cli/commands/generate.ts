import { defineCommand } from "citty";
import { intro, outro } from "@clack/prompts";
import { colors } from "../colors.js";
import { steps } from "../steps.js";

export default defineCommand({
  meta: {
    name: "generate",
    description: "Generate agent files",
  },
  args: {
    cwd: {
      type: "string",
      default: process.cwd(),
      required: false,
    },
  },
  async run({ args }) {
    intro(colors.bgPrimary(` sidekit generate `));

    const kit = await steps.loadSidekit(args.cwd);

    await steps.generate(args.cwd, kit);
  },
});
