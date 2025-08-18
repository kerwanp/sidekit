import { MCPConfig } from "../mcp/types.js";
import { Rule } from "../rules/types.js";

export type GenerateRulesOptions = {
  cwd: string;
  rules: Rule[];
};

export type ConfigureMCPsOptions = {
  cwd: string;
  mcps: Record<string, MCPConfig>;
};

export type AgentOptions = {
  id: string;
  name: string;
  generateRules(options: GenerateRulesOptions): Promise<void>;
  configureMCPs(options: ConfigureMCPsOptions): Promise<void>;
};

export function defineAgent(options: AgentOptions): AgentOptions {
  return options;
}
