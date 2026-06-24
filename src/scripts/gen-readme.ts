/**
 * Generate README.md from the OpenAPI document and gallery examples.
 * Run: npm run docs
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { openapiDocument as doc } from "../openapi.js";
import { examples } from "./examples.js";
import { renderRequestPng as renderQuotePng } from "../components/renderRequest.js";
import type { OpenAPIV3 } from "../types/openapi-types.js";

const IMG_DIR = join("docs", "img");
const IMG_URL = "docs/img";

const skipped: string[] = [];

async function renderImages(): Promise<void> {
  mkdirSync(join(process.cwd(), IMG_DIR), { recursive: true });
  for (const ex of examples) {
    try {
      const png = await renderQuotePng(ex.request);
      writeFileSync(join(process.cwd(), IMG_DIR, `${ex.id}.png`), png);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[gen-readme] example "${ex.id}" SKIPPED: ${msg.split("\n")[0]}`);
      skipped.push(ex.id);
    }
  }
}

function trim(value: unknown): unknown {
  if (typeof value === "string") return value.startsWith("data:") ? "<image>" : value;
  if (Array.isArray(value)) return value.map(trim);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, val]) => [key, trim(val)]));
  }
  return value;
}

function renderGallery(): string {
  const lines: string[] = ["## Message Gallery", ""];
  lines.push("Preview images are generated from `src/scripts/examples.ts` by `npm run docs`.", "");
  for (const ex of examples) {
    if (skipped.includes(ex.id)) continue;
    lines.push(`### ${ex.title}`, "");
    lines.push(`<img src="${IMG_URL}/${ex.id}.png" width="360" alt="${ex.title}">`, "");
    lines.push("<details><summary>JSON</summary>", "", "```json", JSON.stringify(trim(ex.request), null, 2), "```", "", "</details>", "");
  }
  return lines.join("\n");
}

type Schema = OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;

const isRef = (schema: Schema): schema is OpenAPIV3.ReferenceObject => "$ref" in schema;
const refName = (ref: string): string => ref.split("/").pop()!;
const anchor = (name: string): string => name.toLowerCase();
const cell = (value: string): string => value.replace(/\|/g, "\\|").replace(/\n/g, " ");

function typeOf(schema: Schema): string {
  if (isRef(schema)) {
    const name = refName(schema.$ref);
    return `[${name}](#${anchor(name)})`;
  }
  if (schema.enum) return schema.enum.map((value) => `\`${JSON.stringify(value)}\``).join(" \\| ");
  if (schema.oneOf) return schema.oneOf.map(typeOf).join(" \\| ");
  if (schema.anyOf) return schema.anyOf.map(typeOf).join(" \\| ");
  if (schema.type === "array" && schema.items) return `${typeOf(schema.items)}[]`;
  return schema.type ?? "object";
}

function resolve(schema: Schema): OpenAPIV3.SchemaObject | undefined {
  if (!isRef(schema)) return schema;
  const target = (doc.components?.schemas ?? {})[refName(schema.$ref)];
  return target && !isRef(target) ? target : undefined;
}

function collectProps(schema: Schema): { props: Record<string, Schema>; required: Set<string> } {
  const resolved = resolve(schema);
  if (!resolved) return { props: {}, required: new Set() };

  const props: Record<string, Schema> = {};
  const required = new Set<string>();

  for (const member of resolved.allOf ?? []) {
    const collected = collectProps(member);
    Object.assign(props, collected.props);
    collected.required.forEach((key) => required.add(key));
  }

  Object.assign(props, resolved.properties ?? {});
  (resolved.required ?? []).forEach((key) => required.add(key));

  return { props, required };
}

function renderSchema(name: string, schema: Schema): string {
  if (isRef(schema)) return "";

  const lines: string[] = [`### ${name}`, ""];
  if (schema.description) lines.push(cell(schema.description), "");

  if (schema.discriminator && schema.properties) {
    const discriminator = schema.properties[schema.discriminator.propertyName];
    if (discriminator && !isRef(discriminator) && discriminator.enum) {
      lines.push(`Discriminator \`${schema.discriminator.propertyName}\`: ${typeOf(discriminator)}`, "");
    }
  }

  const { props, required } = collectProps(schema);
  if (Object.keys(props).length > 0) {
    lines.push("| Parameter | Type | Required | Description |", "|---|---|---|---|");
    for (const [key, prop] of Object.entries(props)) {
      const req = required.has(key) ? "yes" : "-";
      const def = !isRef(prop) && prop.default !== undefined ? ` (default \`${JSON.stringify(prop.default)}\`)` : "";
      const desc = (!isRef(prop) && prop.description ? prop.description : "") + def;
      lines.push(`| \`${key}\` | ${typeOf(prop)} | ${req} | ${cell(desc)} |`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderEndpoints(): string {
  const lines: string[] = ["## Endpoints", ""];
  for (const [path, item] of Object.entries(doc.paths)) {
    for (const method of ["get", "post", "put", "delete"] as const) {
      const operation = item[method];
      if (!operation) continue;
      lines.push(`- \`${method.toUpperCase()} ${path}\` - ${operation.summary ?? ""}`);
    }
  }
  lines.push("- `GET /docs` - Swagger UI", "- `GET /openapi.json` - raw OpenAPI", "");
  return lines.join("\n");
}

function renderExamples(): string {
  const examplesByName = doc.paths["/render"]?.post?.requestBody?.content["application/json"]?.examples;
  if (!examplesByName) return "";

  const lines: string[] = ["## Request Examples", ""];
  for (const sample of Object.values(examplesByName)) {
    if (sample.summary) lines.push(`_${sample.summary}_`, "");
    lines.push("```json", JSON.stringify(sample.value, null, 2), "```", "");
  }
  return lines.join("\n");
}

const ORDER = [
  "QuoteRequest",
  "QuoteMessage",
  "MessageSender",
  "MessageMedia",
  "MessageEntity",
  "ReplyMessage",
  "ForwardOrigin",
  "Reaction",
  "InlineButton",
  "InlineButtonStyle",
  "PhotoSize",
  "FileRef",
  "Color",
  "Error",
];

function build(): string {
  const schemas = doc.components?.schemas ?? {};
  const names = [...ORDER.filter((name) => name in schemas), ...Object.keys(schemas).filter((name) => !ORDER.includes(name))];

  const out: string[] = [];
  out.push(`# ${doc.info.title}`, "");
  out.push("> Auto-generated from `src/openapi.ts`. Do not edit manually.", "> Regenerate with `npm run docs`.", "");
  if (doc.info.description) out.push(doc.info.description, "");
  out.push(`Schema version: \`${doc.info.version}\`.`, "");

  out.push(renderEndpoints());
  out.push(renderGallery());
  out.push("## Schema", "");
  out.push("The `Required` column marks required properties. Optional properties are marked with `-`.", "");
  for (const name of names) out.push(renderSchema(name, schemas[name]!));
  out.push(renderExamples());

  return out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}

const file = join(process.cwd(), "README.md");
await renderImages();
writeFileSync(file, build());
console.log(`wrote ${file} and ${examples.length} gallery images`);
