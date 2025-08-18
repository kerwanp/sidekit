import { join } from "pathe";
import { loadKitConfig } from "./load_kit_config.js";
import { readdir } from "node:fs/promises";
import { updateKitConfig } from "./update_kit_config.js";
import { readMarkdown } from "../utils/markdown.js";
import z from "zod";
import { KitFileMetadataSchema } from "./schemas.js";

export type IndexKitOptions = {
  cwd: string;
};

export async function indexKit({ cwd }: IndexKitOptions) {
  const config = await loadKitConfig({ cwd: cwd });

  config.rules = [];
  config.docs = [];

  for (const folder of config.folders) {
    const files = await readFolder(join(cwd, folder));

    for (const file of files) {
      if (file.type === "documentation") {
        config.docs.push(file);
      }

      if (file.type === "rule") {
        config.rules.push(file);
      }
    }
  }

  await updateKitConfig({ path: cwd, config });

  return config;
}

async function readFolder(path: string) {
  const files = await readdir(path);

  const rules: z.infer<typeof KitFileMetadataSchema>[] = [];

  for (const file of files) {
    const rulePath = join(path, file);
    const rule = await readMarkdown(rulePath, KitFileMetadataSchema);
    rules.push(rule);
  }

  return rules;
}
