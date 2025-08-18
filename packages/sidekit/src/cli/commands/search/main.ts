import { defineCommand } from "citty";
import { GlobalArgs } from "../../args.js";
import { loadDatabase } from "@sidekit/search";
import { join } from "pathe";
import { intro, spinner } from "@clack/prompts";
import { colors } from "../../colors.js";

export default defineCommand({
  meta: {
    name: "search",
    description: "Search documentation entries",
  },
  args: {
    ...GlobalArgs,
    query: {
      type: "positional",
      description: "Your search query",
      required: true,
    },
  },
  async run({ args }) {
    intro(colors.bgPrimary(` sidekit search `));

    const s = spinner();

    s.start(`Searching for '${args.query}'`);

    const path = join(args.cwd, ".sidekit", "database");
    const db = loadDatabase({ filename: path });

    const results = await db.search(args.query);

    s.stop(`Found ${results.length} documents:`);
    console.log("│");

    for (const result of results) {
      console.log(`│ ${result.name} - ${result.description}`);
    }
  },
});
