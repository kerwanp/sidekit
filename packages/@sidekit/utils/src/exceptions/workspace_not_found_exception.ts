import { Exception } from "./exception.js";

export class WorkspaceNotFoundException extends Exception {
  constructor(options?: ErrorOptions) {
    // TODO: Provide context
    super(`Workspace not found`, options);
  }
}
