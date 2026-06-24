/**
 * Shared gallery examples: one QuoteRequest per message/media type. Used by the
 * README generator to render and embed a preview per type.
 */

import type { QuoteRequest, QuoteMessage } from "../types/index.js";

const dataUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

function preview(color: string, label: string, width = 640, height = 360) {
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect width="${width}" height="${height}" fill="${color}"/>` +
      `<text x="${width / 2}" y="${height / 2 + 28}" font-size="72" font-weight="700" fill="#fff" font-family="Arial" text-anchor="middle">${label}</text>` +
      `</svg>`
  );
}

function square(color: string, label: string) {
  return preview(color, label, 480, 480);
}

const tinyIcon = (color: string, label = "") =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">` +
      `<circle cx="16" cy="16" r="15" fill="${color}"/>` +
      `<text x="16" y="22" font-size="16" font-weight="700" fill="#fff" font-family="Arial" text-anchor="middle">${label}</text>` +
      `</svg>`
  );

const premiumStar = dataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">` +
    `<path d="M16 2.5 19.8 11.8 29.8 12.6 22.2 19.1 24.5 28.8 16 23.6 7.5 28.8 9.8 19.1 2.2 12.6 12.2 11.8Z" fill="#38bdf8"/>` +
    `</svg>`
);

const sticker = dataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">` +
    `<circle cx="110" cy="110" r="96" fill="#FFD93B"/>` +
    `<circle cx="78" cy="92" r="12" fill="#000"/><circle cx="142" cy="92" r="12" fill="#000"/>` +
    `<path d="M72 135c16 24 60 24 76 0" fill="none" stroke="#000" stroke-width="12" stroke-linecap="round"/>` +
    `</svg>`
);

const map = preview("#2b3a2f", "MAP", 640, 360);
const date = Math.floor(new Date(2026, 5, 17, 9, 41).getTime() / 1000);

const from = { id: 1, name: "Vsevolod O.", color: 5 as const };
const bot = { id: 2, name: "Release Bot", color: 1 as const };
const alice = { id: 3, name: "Alice", color: 3 as const };

const one = (msg: QuoteMessage): QuoteRequest => ({
  theme: "dark",
  backgroundColor: "#0e1621",
  scale: 2,
  messages: [{ avatar: true, date, ...msg }],
});

const photo = (label: string, color: string, width = 640, height = 360) => ({
  type: "photo" as const,
  width,
  height,
  sizes: [{ url: preview(color, label, width, height), width, height }],
});

export interface Example {
  id: string;
  title: string;
  request: QuoteRequest;
}

export const examples: Example[] = [
  {
    id: "text",
    title: "Text with markdown",
    request: one({
      from,
      text: "Hello! This is **bold**, *italic*, `code`, ~~strikethrough~~ and ||spoiler||.",
    }),
  },
  {
    id: "html",
    title: "HTML parse mode",
    request: {
      theme: "dark",
      backgroundColor: "#0e1621",
      scale: 2,
      parseMode: "html",
      messages: [
        {
          from,
          avatar: true,
          date,
          text: 'HTML: <b>bold</b>, <i>italic</i>, <u>underline</u>, <code>code</code>, <a href="https://t.me">link</a>.',
        },
      ],
    },
  },
  {
    id: "code-block",
    title: "Code block",
    request: one({
      from,
      text: "Example:\n```ts\nconst answer: number = 42;\nfunction greet(name: string) {\n  return `Hi, ${name}`;\n}\n```",
    }),
  },
  {
    id: "blockquote",
    title: "Blockquote",
    request: {
      theme: "dark",
      backgroundColor: "#0e1621",
      scale: 2,
      parseMode: "html",
      messages: [
        {
          from,
          avatar: true,
          date,
          text: "Before quote\n<blockquote>Quoted text with <b>bold</b> and a second line.</blockquote>\nAfter quote",
        },
      ],
    },
  },
  {
    id: "custom-emoji",
    title: "Custom emoji entity",
    request: one({
      from,
      text: "Premium * emoji",
      entities: [{ type: "custom_emoji", offset: 8, length: 1, customEmojiId: "1", emojiUrl: premiumStar }],
    }),
  },
  {
    id: "unicode-emoji",
    title: "Unicode emoji",
    request: one({
      from,
      text: "Regular emoji render without emojiUrl: 😄 🚀 ❤️ 🎯",
    }),
  },
  {
    id: "inline-buttons",
    title: "Inline keyboard buttons",
    request: one({
      from: bot,
      text: "Choose an action:",
      buttons: [
        [
          { text: "Open site", type: "url", url: "https://t.me", style: { type: "primary" } },
          { text: "Premium preview", type: "web_app", style: { iconUrl: premiumStar } },
        ],
        [
          { text: "Approve", type: "suggestedMessage", buttonType: "approve", style: { type: "success" } },
          { text: "Request changes", type: "suggestedMessage", buttonType: "suggestChanges", style: { type: "destructive" } },
        ],
      ],
    }),
  },
  {
    id: "button-grid",
    title: "Equal-width button grid",
    request: one({
      from: bot,
      text: "Rows split by column count, not by label length.",
      buttons: [
        [
          { text: "Short", type: "callback" },
          { text: "Very very long button label", type: "callback" },
        ],
        [
          { text: "One", type: "callback" },
          { text: "Two", type: "callback" },
          { text: "Three long label", type: "callback" },
        ],
      ],
    }),
  },
  {
    id: "conversation",
    title: "Conversation grouping",
    request: {
      theme: "dark",
      backgroundColor: "#0e1621",
      scale: 2,
      messages: [
        { from, avatar: true, date, text: "First message in a group." },
        { from, avatar: true, date, text: "Second message from the same sender." },
        { from: alice, avatar: true, date, replyMessage: { name: "Vsevolod O.", text: "First message in a group." }, text: "Reply from another person." },
      ],
    },
  },
  {
    id: "forwarded-via-edited",
    title: "Forwarded, via bot and edited",
    request: one({
      from,
      forwardedFrom: { type: "channel", name: "Digest", username: "digest" },
      viaBot: "gif",
      edited: true,
      text: "Forwarded message sent via an inline bot.",
    }),
  },
  {
    id: "photo",
    title: "Single photo",
    request: one({ from, media: photo("PHOTO", "#2563eb") }),
  },
  {
    id: "photo-caption",
    title: "Photo with caption",
    request: one({ from, media: photo("PHOTO", "#16a34a"), text: "Photo caption with **markdown**." }),
  },
  {
    id: "album-3",
    title: "Photo album: 3 items",
    request: one({
      from,
      media: { type: "album", items: [photo("1", "#2563eb", 480, 480), photo("2", "#16a34a", 480, 480), photo("3", "#dc2626", 480, 480)] },
      text: "Album caption.",
    }),
  },
  {
    id: "album-no-caption",
    title: "Photo album without caption (overlay time)",
    request: one({
      from,
      media: { type: "album", items: [photo("1", "#2563eb", 480, 480), photo("2", "#16a34a", 480, 480), photo("3", "#dc2626", 480, 480)] },
    }),
  },
  {
    id: "album-6",
    title: "Photo album: 6 wide items",
    request: one({
      from,
      media: {
        type: "album",
        items: [
          photo("1", "#2563eb"),
          photo("2", "#16a34a"),
          photo("3", "#dc2626"),
          photo("4", "#ca8a04"),
          photo("5", "#9333ea"),
          photo("6", "#0891b2"),
        ],
      },
      text: "Six wide photos use a 1 / 2 / 3 layout.",
    }),
  },
  {
    id: "album-mixed",
    title: "Mixed media album",
    request: one({
      from,
      media: {
        type: "album",
        items: [
          photo("1", "#2563eb"),
          { type: "video", width: 640, height: 360, file: { url: "" }, thumbnail: { url: preview("#0f766e", "VIDEO"), width: 640, height: 360 }, durationSec: 83 },
          { type: "animation", width: 480, height: 360, file: { url: "" }, thumbnail: { url: preview("#7c3aed", "GIF", 480, 360), width: 480, height: 360 }, durationSec: 5 },
          photo("4", "#ca8a04"),
        ],
      },
      text: "Mixed album with photo, video and GIF.",
    }),
  },
  {
    id: "paid-media",
    title: "Paid media",
    request: one({
      from,
      media: {
        type: "paid_media",
        stars: 125,
        mediaCount: 4,
        items: [
          photo("1", "#2563eb"),
          { type: "video", width: 640, height: 360, file: { url: "" }, thumbnail: { url: preview("#0f766e", "VIDEO"), width: 640, height: 360 }, durationSec: 41 },
          photo("3", "#dc2626"),
          { type: "animation", width: 480, height: 360, file: { url: "" }, thumbnail: { url: preview("#7c3aed", "GIF", 480, 360), width: 480, height: 360 }, durationSec: 5 },
        ],
      },
      text: "Subscriber-only media pack.",
    }),
  },
  {
    id: "video",
    title: "Video",
    request: one({
      from,
      media: { type: "video", width: 640, height: 360, file: { url: "" }, thumbnail: { url: preview("#0f766e", "VIDEO"), width: 640, height: 360 }, durationSec: 83 },
    }),
  },
  {
    id: "animation",
    title: "Animation / GIF",
    request: one({
      from,
      media: { type: "animation", width: 480, height: 360, file: { url: "" }, thumbnail: { url: preview("#7c3aed", "GIF", 480, 360), width: 480, height: 360 }, durationSec: 5 },
    }),
  },
  {
    id: "video-note",
    title: "Video note",
    request: one({
      from,
      media: { type: "video_note", length: 190, durationSec: 12, file: { url: "" }, thumbnail: { url: square("#be123c", "NOTE"), width: 480, height: 480 } },
    }),
  },
  {
    id: "sticker",
    title: "Sticker",
    request: one({
      from,
      media: { type: "sticker", format: "static", width: 512, height: 512, file: { url: sticker } },
    }),
  },
  {
    id: "document",
    title: "Document",
    request: one({
      from,
      media: { type: "document", fileName: "storybook-report.zip", file: { url: "", size: 8_420_000 } },
    }),
  },
  {
    id: "document-thumbnail",
    title: "Document with thumbnail",
    request: one({
      from,
      media: {
        type: "document",
        fileName: "image-document.jpg",
        mimeType: "image/jpeg",
        file: { url: "", size: 2_400_000 },
        thumbnail: { url: preview("#2563eb", "JPG", 120, 120), width: 120, height: 120 },
      },
    }),
  },
  {
    id: "multiple-files",
    title: "Multiple files as grouped messages",
    request: {
      theme: "dark",
      backgroundColor: "#0e1621",
      scale: 2,
      messages: [
        { from, avatar: true, date, media: { type: "document", fileName: "design-spec.pdf", file: { url: "", size: 1_240_000 } } },
        { from, avatar: true, date, media: { type: "document", fileName: "screenshots.zip", file: { url: "", size: 8_420_000 } } },
        { from, avatar: true, date, media: { type: "document", fileName: "notes.txt", file: { url: "", size: 14_200 } } },
      ],
    },
  },
  {
    id: "voice",
    title: "Voice message",
    request: one({ from, media: { type: "voice", durationSec: 7, waveform: [2, 6, 12, 22, 10, 8, 18, 30, 14, 7] } }),
  },
  {
    id: "audio",
    title: "Audio",
    request: one({ from, media: { type: "audio", durationSec: 215, title: "Bohemian Rhapsody", performer: "Queen", cover: { url: tinyIcon("#7c3aed", "A"), width: 32, height: 32 } } }),
  },
  {
    id: "link-preview",
    title: "Link preview",
    request: one({
      from,
      text: "https://telegram.org/blog",
      webPage: {
        url: "https://telegram.org/blog",
        siteName: "Telegram",
        title: "Telegram Blog",
        description: "Recent product updates and platform news from Telegram.",
        photo: { url: preview("#2563eb", "LINK"), width: 640, height: 360 },
      },
    }),
  },
  {
    id: "link-preview-audio",
    title: "Link preview with audio",
    request: one({
      from,
      text: "Audio link preview:",
      webPage: {
        url: "https://music.example/track",
        siteName: "Music Example",
        title: "Evening Theme",
        audio: {
          type: "audio",
          durationSec: 194,
          title: "Evening Theme",
          performer: "Telegram Band",
          cover: { url: tinyIcon("#7c3aed", "A"), width: 32, height: 32 },
        },
      },
    }),
  },
  {
    id: "link-preview-image",
    title: "Image link as photo",
    request: one({
      from,
      text: "https://images.example/photo.jpg",
      webPage: {
        url: "https://images.example/photo.jpg",
        photo: { url: preview("#2563eb", "PHOTO"), width: 640, height: 360 },
      },
    }),
  },
  {
    id: "poll",
    title: "Poll",
    request: one({
      from,
      media: {
        type: "poll",
        question: "Which layout should we ship?",
        pollType: "regular",
        anonymous: true,
        multipleAnswers: true,
        totalVoters: 20,
        options: [
          { text: "Telegram-like", voterPercent: 60, voters: 12 },
          { text: "Compact", voterPercent: 25, voters: 5 },
          { text: "Experimental", voterPercent: 15, voters: 3 },
        ],
      },
    }),
  },
  {
    id: "todo",
    title: "Todo list",
    request: one({
      from,
      media: {
        type: "todo",
        title: "Release checklist",
        othersCanComplete: true,
        items: [
          { id: 1, title: "Port message components", completed: true, completedByName: "Vsevolod O." },
          { id: 2, title: "Check media layouts", completed: true, completedByName: "Alice" },
          { id: 3, title: "Update OpenAPI and README" },
          { id: 4, title: "Run Storybook build" },
        ],
      },
    }),
  },
  {
    id: "location",
    title: "Location / venue preview",
    request: one({ from, media: { type: "location", latitude: 55.75, longitude: 37.62, preview: { url: map, width: 640, height: 360 } } }),
  },
  {
    id: "reply-media",
    title: "Reply with media thumbnail",
    request: one({
      from,
      replyMessage: { name: "Alice", mediaType: "photo", thumbnailUrl: preview("#2563eb", "R", 64, 64) },
      text: "Reply to a photo.",
    }),
  },
  {
    id: "reactions",
    title: "Reactions",
    request: one({
      from,
      text: "Message with reactions.",
      reactions: [
        { kind: "emoji", emojiUrl: tinyIcon("#ef4444", "+"), count: 12 },
        { kind: "custom_emoji", customEmojiId: "1", emojiUrl: premiumStar, count: 3 },
      ],
    }),
  },
];
