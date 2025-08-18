import z from "zod";

const AgentSchema = z.enum([
  "copilot",
  "claude",
  "codex",
  "jules",
  "cursor",
  "windsurf",
  "cline",
  "amp",
  "aider",
  "firebase-studio",
  "open-hands",
  "gemini",
  "junie",
  "augment",
  "kilo",
  "opencode",
  "goose",
]);

export const MCPConfigSchema = z.object({
  type: z.enum(["stdio"]),
  command: z.string(),
  args: z.array(z.string()),
  env: z.record(z.string(), z.string()),
});

export const SidekitJsonSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  agents: z.array(AgentSchema).default([]).describe("List of agents"),
  rules: z.array(z.string()).default([]),
  docs: z.array(z.string()).default([]),
  dependencies: z
    .array(z.string())
    .default([])
    .describe("List of kits to install"),
  mcps: z.record(z.string(), MCPConfigSchema).default({}),
});
