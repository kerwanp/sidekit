import { writeConfig } from "@sidekit/utils/config";
import { SidekitJsonSchema } from "./schema.js";
import { SidekitJson } from "./types.js";

/**
 * Asynchronously writes data to a `sidekit.json` file.
 * @param path - The path to the file where the `package.json` is written.
 * @param config - The `package.json` object to write. See {@link SidekitJson}.
 */
export async function writeSidekitJSON(
  path: string,
  config: SidekitJson,
): Promise<void> {
  await writeConfig(path, config, SidekitJsonSchema);
}
