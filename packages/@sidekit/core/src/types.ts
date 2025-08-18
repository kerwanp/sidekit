import { z } from "zod";
import { schemas } from "./schemas.js";
import { Rule } from "./rules/types.js";
import { Doc } from "./docs/types.js";
import { SidekitJson } from "@sidekit/config";
import { MCPConfig } from "./mcp/types.js";

export type SidekitKit = z.infer<typeof schemas.kit>;
export type SidekitRule = z.infer<typeof schemas.rule>;
export type SidekitConfig = z.infer<typeof schemas.config>;
export type SidekitRegistry = z.infer<typeof schemas.registry>;
export type SidekitPreset = z.infer<typeof schemas.preset>;

export type SidekitGeneratorOptions = {
  cwd: string;
  config: SidekitConfig;
  rules: SidekitRule[];
};

export type SidekitGenerator = (
  options: SidekitGeneratorOptions,
) => Promise<void>;

export type Sidekit = {
  id: string;
  name?: string;
  description?: string;
  agents: SidekitJson["agents"];
  rules: Rule[];
  docs: Doc[];
  mcps: Record<string, MCPConfig>;
  dependencies: Sidekit[];
};
