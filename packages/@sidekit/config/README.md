# @sidekit/config

Package for reading and writing `sidekit.json` files.

## Install

```bash
# npm
npm i @sidekit/config

# yarn
yarn add @sidekit/config

# pnpm
pnpm add @sidekit/config
```

## Usage

### `readSidekitJSON`

```ts
import { readSidekitJSON } from "@sidekit/config";

const config = await readSidekitJSON();

// or

const config = await readSidekitJSON("/path/to/folder");
```

### `writeSidekitJSON`

```ts
import { writeSidekitJSON } from "@sidekit/config";

await writeSidekitJSON("/path/to/sidekit.json", config);
```

### `resolveSidekitJSON`

```ts
import { resolveSidekitJSON } from "@sidekit/config";

const path = await resolveSidekitJSON();

// or

const path = await resolveSidekitJSON("/path/to/folder");
```
