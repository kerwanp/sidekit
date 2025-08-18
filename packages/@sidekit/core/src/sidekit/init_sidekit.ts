import { SidekitConfig } from "../types.js";
import { join } from "node:path";
import { createDir } from "../utils/file.js";
import { writeSidekitJSON } from "@sidekit/config";
import { writeMarkdown } from "../utils/markdown.js";

export type InitSidekit = {
  path: string;
  agents: SidekitConfig["agents"];
};

export async function initSidekit({ path, agents }: InitSidekit) {
  await createDir(join(path, ".sidekit"));

  await writeSidekitJSON(join(path, "sidekit.json"), {
    agents,
    rules: [".sidekit/rules/introduction.md"],
    docs: [],
    mcps: {},
    dependencies: [],
  });

  await createDir(join(path, ".sidekit", "rules"));

  await writeMarkdown(
    join(path, ".sidekit", "rules", "introduction.md"),
    `# Agent guidelines and rules

This file provides guidance to Coding agents when working with code in this repository.
`,
    {
      name: "Introduction",
      description: `This file is used as the header and introduction for coding agents.
You might want to add some introduction about your project and repository.`,
      type: "rule",
    },
  );
}
