import { fetchFile } from "./fetch_file.js";
import { readFile } from "./read_file.js";

function normalizeURL(url: URL | string, base: string | URL = process.cwd()) {
  if (url instanceof URL) {
    return url;
  }

  try {
    return new URL(url);
  } catch {
    return new URL(url, new URL(`${base}/`, "file://"));
  }
}

/**
 * Load a remote or local file from a path or url.
 *
 * @param path - path or url to the file.
 * @returns the file content in utf8.
 * @throws {FileException} The file cannot be read.
 */
export async function loadFile(url: URL | string) {
  const normalized = normalizeURL(url);

  if (normalized.protocol === "file:") {
    return readFile(normalized);
  }

  return fetchFile(normalized);
}
