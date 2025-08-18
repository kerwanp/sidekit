/**
 * Fetch a remote file from a path or url.
 *
 * @param path - path or url to the file.
 * @returns the file content in utf8.
 * @throws {FileException} The file cannot be read.
 */
export async function fetchFile(url: URL | string) {
  const response = await fetch(url);

  if (response.status === 404) throw new Error("File not found"); // TODO: Error
  if (response.status !== 200) throw new Error("Fetch failed"); // TODO: Error

  return response.text();
}
