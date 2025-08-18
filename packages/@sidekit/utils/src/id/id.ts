import { join } from "pathe";
import { IDProtocol } from "./types.js";

/**
 * Utility class for working with ids.
 */
export class ID extends URL {
  id: string;
  base: string | URL;

  constructor(
    id: string,
    base: string | URL = process.cwd(),
    defaultProtocol: IDProtocol = "link",
  ) {
    let url: string | undefined;
    const { protocol, path } = ID.parseID(id, defaultProtocol);

    if (protocol === "github") {
      const [owner, repo, ...segments] = path.split("/");
      url = `https://raw.githubusercontent.com/${owner}/${repo}/refs/heads/main/${segments.join("/")}`;
    }

    if (protocol === "link") {
      if (base instanceof URL) {
        url = join(base.href, path);
      } else {
        url = `file://${base}/${path}`;
      }
    }

    if (protocol === "registry") {
      url = `https://raw.githubusercontent.com/kerwanp/sidekit/refs/heads/main/registry/${path}`;
    }

    if (!url) {
      throw new Error(`Wrong protocol ${protocol}`); // TODO: Proper error
    }

    super(url);
    this.id = `${protocol}:${path}`;
    this.base = base;
  }

  static parseID(id: string, defaultProtocol: IDProtocol = "link") {
    let protocol = defaultProtocol;
    let path: string;

    if (id.includes(":")) {
      [protocol, path] = id.split(":") as any; // TODO: parse this properly
    } else {
      path = id;
    }

    return { protocol, path };
  }
}
