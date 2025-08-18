import z from "zod";

export const DocMetadataSchema = z.object({
  name: z.string(),
  description: z.string(),
  type: z.literal("documentation"),
});
