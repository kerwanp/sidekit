import { join } from "pathe";
import { readConfig } from "../utils/config.js";
import { KitConfigSchema } from "./schemas.js";

export type ResolveKitOptions = {
  cwd: string;
};

export async function loadKitConfig({ cwd }: ResolveKitOptions) {
  const config = await readConfig(join(cwd, "sidekit.json"), KitConfigSchema);
  return config;
}
