import { SidekitJson } from "@sidekit/config";
import claude from "../agents/claude.js";
import { AgentOptions } from "../agents/define.js";
import { MCPConfig } from "../mcp/types.js";
import { Rule } from "../rules/types.js";

export type GenerateOptions = {
  cwd: string;
  agents: SidekitJson["agents"];
  rules: Rule[];
  mcps: Record<string, MCPConfig>;
};

const agents: Record<SidekitJson["agents"][number], AgentOptions> = {
  copilot: claude,
  claude,
  codex: claude,
  jules: claude,
  cursor: claude,
  windsurf: claude,
  cline: claude,
  amp: claude,
  aider: claude,
  "firebase-studio": claude,
  "open-hands": claude,
  gemini: claude,
  junie: claude,
  augment: claude,
  kilo: claude,
  opencode: claude,
  goose: claude,
};

export async function generate(options: GenerateOptions) {
  await Promise.all(
    options.agents.map(async (name) => {
      const agent = agents[name];

      await agent.generateRules({ cwd: options.cwd, rules: options.rules });
      await agent.configureMCPs({
        cwd: options.cwd,
        mcps: {
          ...options.mcps,
          sidekit: {
            type: "stdio",
            command: "yarn",
            args: ["sidekit", "mcp"],
            env: {},
          },
        },
      });
    }),
  );
}
