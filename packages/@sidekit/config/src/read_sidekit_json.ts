import { readConfig } from "@sidekit/utils/config";
import { ResolveOptions } from "pkg-types";
import { SidekitJson } from "./types.js";
import { SidekitJsonSchema } from "./schema.js";

/**
 * Reads a `sidekit.json` file.
 * @param id - The path identifier for the sidekit.json, defaults to the current working directory.
 * @param options - The options for resolving and reading the file. See {@link ResolveOptions}.
 * @returns a promise resolving to the parsed `sidekit.json` object.
 */
export async function readSidekitJSON(
  path: string | URL,
): Promise<SidekitJson> {
  return readConfig(path, SidekitJsonSchema);
}
