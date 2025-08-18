import { promises as fs } from "fs";
import path from "path";
import { WorkspaceNotFoundException } from "../exceptions/workspace_not_found_exception.js";

/**
 * Finds the workspace root directory by looking for workspace indicator files
 *
 * @param from - Directory to start searching from (defaults to current working directory)
 * @param indicators - Array of files/directories to look for (defaults to common workspace indicators)
 * @returns Promise that resolves to the workspace root path, or null if not found
 * @throws {WorkspaceNotFoundException} The workspace could not be found.
 */
export async function findWorkspaceDir(
  from: string = process.cwd(),
  indicators: string[] = [
    "package.json",
    ".git",
    "tsconfig.json",
    "composer.json",
  ],
): Promise<string | null> {
  let currentDir = path.resolve(from);
  const root = path.parse(currentDir).root;

  while (currentDir !== root) {
    try {
      // Check if any of the indicator files/directories exist in current directory
      const checks = indicators.map(async (indicator) => {
        const fullPath = path.join(currentDir, indicator);
        try {
          await fs.access(fullPath);
          return true;
        } catch {
          return false;
        }
      });

      const results = await Promise.all(checks);

      // If any indicator is found, this is likely the workspace root
      if (results.some(Boolean)) {
        return currentDir;
      }

      // Move up one directory
      currentDir = path.dirname(currentDir);
    } catch (error) {
      // If we can't read the directory, continue up the tree
      currentDir = path.dirname(currentDir);
    }
  }

  // Check the root directory as well
  try {
    const checks = indicators.map(async (indicator) => {
      const fullPath = path.join(currentDir, indicator);
      try {
        await fs.access(fullPath);
        return true;
      } catch (e) {
        throw new WorkspaceNotFoundException({ cause: e });
      }
    });

    const results = await Promise.all(checks);

    if (results.some((exists) => exists)) {
      return currentDir;
    }
  } catch {
    // Ignore errors at root level
  }

  throw new WorkspaceNotFoundException();
}
