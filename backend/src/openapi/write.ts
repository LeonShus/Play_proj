import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { apiDocument } from "./document.js";

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../openapi/openapi.json");

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(apiDocument, null, 2)}\n`, "utf8");

console.log(`OpenAPI document written to ${outputPath}`);
