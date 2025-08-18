import { defineCommand } from "citty";
import { GlobalArgs } from "../../args.js";
import { steps } from "../../steps.js";
import { intro } from "@clack/prompts";
import { colors } from "../../colors.js";
import { loadSidekit } from "@sidekit/core";
import { ID } from "@sidekit/utils/id";

export default defineCommand({
  meta: {
    name: "refresh",
    description: "Refresh vector database",
  },
  args: {
    ...GlobalArgs,
  },
  async run({ args }) {
    intro(colors.bgPrimary(` sidekit db refresh `));

    const kit = await loadSidekit(new ID(".", args.cwd, "link"));

    steps.database.clear(args.cwd);

    await steps.database.index(kit);
  },
});
