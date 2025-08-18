import { defineCommand } from "citty";
import { intro, outro } from "@clack/prompts";
import { colors } from "../colors.js";
import { loadSidekit } from "@sidekit/core";
import { ID } from "@sidekit/utils/id";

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

    const kit = await loadSidekit(new ID("link:./", args.cwd));

    console.log(kit);

    outro(`done`);
  },
});
