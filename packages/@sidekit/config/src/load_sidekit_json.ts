import { loadConfig } from "@sidekit/utils/config";
import { ResolveOptions } from "pkg-types";
import { SidekitJson } from "./types.js";
import { SidekitJsonSchema } from "./schema.js";

/**
 * Reads a local or remote `sidekit.json` file.
 * @param id - The path identifier for the sidekit.json, defaults to the current working directory.
 * @param options - The options for resolving and reading the file. See {@link ResolveOptions}.
 * @returns a promise resolving to the parsed `sidekit.json` object.
 */
export async function loadSidekitJSON(
  path: string | URL,
): Promise<SidekitJson> {
  return loadConfig(path, SidekitJsonSchema);
}
