/** Verify raw base64 image input (no data: prefix) renders. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { renderRequestPng as renderQuotePng } from "../components/renderRequest.js";
import type { QuoteRequest } from "../types/index.js";

// Make a real PNG, then strip to RAW base64 (no "data:image/png;base64," prefix).
const pngBuf = new Resvg(
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#2f8f5b"/><text x="150" y="115" font-size="48" fill="#fff" font-family="sans-serif" text-anchor="middle">RAW b64</text></svg>`
).render().asPng();
const rawBase64 = Buffer.from(pngBuf).toString("base64");
console.log(`raw base64 starts with: ${rawBase64.slice(0, 8)} (no data: prefix)`);

const req: QuoteRequest = {
  theme: "dark",
  backgroundColor: "#0e1621",
  scale: 2,
  messages: [
    {
      from: { id: 1, name: "Всеволод О.", color: 5 },
      avatar: true,
      media: { type: "photo", width: 300, height: 200, sizes: [{ url: rawBase64, width: 300, height: 200 }] },
      text: "Фото передано сырым base64.",
      date: Math.floor(Date.now() / 1000),
    },
  ],
};

const out = join(process.cwd(), ".out");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "base64.png"), await renderQuotePng(req));
console.log("wrote .out/base64.png");
