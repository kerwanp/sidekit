import { SidekitJsonSchema } from "@sidekit/config";
import { writeFile } from "node:fs/promises";
import { toJSONSchema } from "zod";

const schemas = {
  config: SidekitJsonSchema,
};

for (const [name, schema] of Object.entries(schemas)) {
  const path = new URL(`../schemas/${name}.json`, import.meta.url);
  const json = toJSONSchema(schema);

  console.log(path);

  await writeFile(path, JSON.stringify(json));
}
