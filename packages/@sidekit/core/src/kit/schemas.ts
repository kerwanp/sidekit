import z from "zod";
import { schemas } from "../schemas.js";

export const KitRuleSchema = z.object({
  id: z.string(),
  parent: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.literal("rule"),
  content: z.string(),
});

export const KitDocumentationSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.literal("documentation"),
  content: z.string(),
});

export const KitConfigSchema = z.object({
  $schema: z.string().optional(),
  packages: z
    .array(z.string())
    .default([])
    .describe("Propose this kit when the specified packages are installed"),
  folders: z.array(z.string()).describe("List of folders to index"),
  name: z.string().describe("Name used to identify the kit"),
  description: z.string().optional().describe("Description of the kit"),
  presets: z.record(z.string(), schemas.preset),
  rules: z.array(KitRuleSchema).default([]),
  docs: z.array(KitDocumentationSchema).default([]),
});

export const KitFileMetadataSchema = KitRuleSchema.or(KitDocumentationSchema);
