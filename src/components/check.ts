/** Verify the React message components render to an image via Satori. */
import React from "react";
import { writeFileSync, mkdirSync } from "node:fs";
import { Message } from "./Message.js";
import { renderToPng } from "./satori.js";
import type { QuoteMessage } from "../types/index.js";

const from = { id: 1, name: "Всеволод О.", color: 5 as const };
const date = Math.floor(new Date(2026, 5, 17, 9, 41).getTime() / 1000);

const messages: { msg: QuoteMessage; groupFirst?: boolean; groupLast?: boolean }[] = [
  { msg: { from: { ...from, rank: "Admin" }, avatar: true, date, text: "Короткое." } },
  {
    msg: {
      from,
      avatar: true,
      date,
      text: "Длинное сообщение в несколько строк — проверяем перенос и время в правом нижнем углу.",
    },
  },
  { msg: { from, avatar: true, date, replyMessage: { name: "Михаил", text: "Исходное сообщение" }, text: "Это ответ." } },
  {
    msg: {
      from,
      avatar: true,
      date,
      media: { type: "document", fileName: "fabric-installer-1.1.0.exe", file: { url: "", size: Math.round(460.2 * 1024) } },
    },
  },
  { msg: { from, avatar: true, date, media: { type: "voice", durationSec: 7 } } },
];

const tree = React.createElement(
  "div",
  { style: { display: "flex", flexDirection: "column", gap: 8, padding: 16, backgroundColor: "#0e1621" } },
  ...messages.map((m, i) => React.createElement(Message, { key: i, message: m.msg }))
);

mkdirSync(".out", { recursive: true });
writeFileSync(".out/component.png", await renderToPng(tree, 520));
console.log("wrote .out/component.png");
