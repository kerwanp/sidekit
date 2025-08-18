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

export const SidekitJsonSchema = z.object({
  agents: z.array(AgentSchema).default([]).describe("List of agents"),
  rules: z.array(z.string()).default([]),
  docs: z.array(z.string()).default([]),
  dependencies: z
    .array(z.string())
    .default([])
    .describe("List of kits to install"),
});
