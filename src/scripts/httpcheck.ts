/**
 * End-to-end check: boot the Express app on an ephemeral port, POST /render,
 * and write the response to .out/http.png. Run: npx tsx src/scripts/httpcheck.ts
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { AddressInfo } from "node:net";
import { createApp } from "../app.js";

const app = createApp();
const server = app.listen(0);
await new Promise<void>((r) => server.once("listening", () => r()));
const { port } = server.address() as AddressInfo;

const body = JSON.stringify({
  theme: "dark",
  messages: [
    { from: { id: 1, name: "Тест", rank: "Admin", color: 3 }, text: "Привет **мир** и `code`" },
  ],
});

const res = await fetch(`http://localhost:${port}/render`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body,
});

const buf = Buffer.from(await res.arrayBuffer());
mkdirSync(join(process.cwd(), ".out"), { recursive: true });
writeFileSync(join(process.cwd(), ".out", "http.png"), buf);
console.log(`status=${res.status} type=${res.headers.get("content-type")} bytes=${buf.length}`);

server.close();
