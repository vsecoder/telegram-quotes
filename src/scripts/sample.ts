/**
 * Dev helper: render video / animation message types.
 * Run with: npx tsx src/scripts/sample.ts
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderRequestPng as renderQuotePng } from "../components/renderRequest.js";
import type { QuoteRequest } from "../types/index.js";

const dataUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const preview = (color: string, label: string) =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="320">` +
      `<rect width="500" height="320" fill="${color}"/>` +
      `<text x="250" y="180" font-size="90" fill="#fff" font-family="sans-serif" text-anchor="middle">${label}</text></svg>`
  );

const thumb = (color: string) =>
  dataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="${color}"/></svg>`);

const date = Math.floor(new Date(2026, 5, 17, 9, 41).getTime() / 1000);
const from = { id: 1, name: "Всеволод О.", color: 5 as const };

const sample: QuoteRequest = {
  theme: "dark",
  backgroundColor: "#0e1621",
  scale: 2,
  messages: [
    {
      from,
      avatar: true,
      media: { type: "video", width: 500, height: 320, file: { url: "" }, thumbnail: { url: preview("#3b6ea5", "VIDEO"), width: 500, height: 320 }, durationSec: 95 },
      date,
    },
    {
      from,
      avatar: true,
      media: { type: "animation", width: 500, height: 320, file: { url: "" }, thumbnail: { url: preview("#7a3ba5", "GIF"), width: 500, height: 320 } },
      text: "Анимация с подписью — время внизу справа, GIF слева.",
      date,
    },
    {
      from,
      avatar: true,
      replyMessage: { name: "Михаил", mediaType: "video", thumbnailUrl: thumb("#a5673b") },
      text: "Ответ на видео — квадратная миниатюра, подпись «Video».",
      date,
    },
  ],
};

const out = join(process.cwd(), ".out");
mkdirSync(out, { recursive: true });
const png = await renderQuotePng(sample);
writeFileSync(join(out, "sample.png"), png);
console.log(`wrote sample.png (${png.length} bytes)`);
