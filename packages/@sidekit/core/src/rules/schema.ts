import z from "zod";

export const RuleMetadataSchema = z.object({
  parent: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  type: z.literal("rule"),
});
