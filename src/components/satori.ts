/**
 * Bridge that lets the React message components also produce images.
 *
 * Satori does NOT invoke React function components, so we recursively resolve
 * them into intrinsic elements first, then hand the tree to Satori (which reads
 * React intrinsic elements natively) and rasterize with resvg.
 */

import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { Fragment, type ReactElement } from "react";
import { loadFonts } from "../render/fonts.js";
import { createEmojiAssetLoader, preloadEmojis } from "../render/emoji.js";
import type { EmojiBrand } from "../types/index.js";

/** Collect all string children from a resolved element tree (for emoji preload). */
function collectText(node: any, out: string[] = []): string[] {
  if (node == null) return out;
  if (typeof node === "string") { out.push(node); return out; }
  if (typeof node === "number") return out;
  if (Array.isArray(node)) { for (const n of node) collectText(n, out); return out; }
  if (typeof node === "object" && node.props) collectText(node.props.children, out);
  return out;
}

/* eslint-disable @typescript-eslint/no-explicit-any */

/** Recursively invoke function components / fragments down to intrinsic nodes. */
export function resolve(node: any): any {
  if (node == null || typeof node === "boolean") return null;
  if (typeof node === "string" || typeof node === "number") return node;
  if (Array.isArray(node)) return node.flatMap((n) => resolve(n)).filter((n) => n != null);
  if (typeof node !== "object" || !("type" in node)) return node;
  if (node.type === Fragment) return resolve(node.props?.children);
  if (typeof node.type === "function") return resolve(node.type(node.props));
  const children = node.props?.children;
  if (children === undefined) return node;
  return { ...node, props: { ...node.props, children: resolve(children) } };
}

/** Render a React element tree to an SVG string (auto height by width). */
export async function renderToSvg(
  element: ReactElement,
  width: number,
  emojiBrand?: EmojiBrand
): Promise<string> {
  const resolved = resolve(element);
  // Pre-warm the emoji cache so Satori's loader returns synchronously from
  // cache for every emoji - avoids a Satori bug where multiple async loader
  // results race and only the first/last emoji ends up in the output SVG.
  await preloadEmojis(collectText(resolved).join(" "), emojiBrand);
  return satori(resolved, {
    width,
    fonts: loadFonts(),
    loadAdditionalAsset: createEmojiAssetLoader(emojiBrand),
  });
}

/** Render a React element tree to a PNG buffer. */
export async function renderToPng(
  element: ReactElement,
  width: number,
  scale = 2,
  emojiBrand?: EmojiBrand
): Promise<Buffer> {
  const svg = await renderToSvg(element, width, emojiBrand);
  const png = new Resvg(svg, {
    fitTo: { mode: "width", value: Math.round(width * Math.max(1, Math.min(3, scale))) },
    background: "transparent",
  }).render().asPng();
  return Buffer.from(png);
}
