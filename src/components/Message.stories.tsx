/** @jsxRuntime automatic @jsxImportSource react */
import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Message } from "./Message.js";
import type { QuoteMessage } from "../types/index.js";

const from = { id: 1, name: "Vsevolod O.", color: 5 };
const alice = { id: 2, name: "Alice", color: 3 };
const bot = { id: 3, name: "Release Bot", color: 1 };
const date = Math.floor(new Date(2026, 5, 17, 9, 41).getTime() / 1000);

const meta = {
  title: "Message/Text",
  component: Message,
  decorators: [(Story) => <div style={{ padding: 16 }}>{<Story />}</div>],
} satisfies Meta<typeof Message>;

export default meta;
type Story = StoryObj<typeof Message>;

const base: QuoteMessage = {
  from,
  avatar: true,
  text: "Hello. This is a plain text message.",
  date,
};

function svgImage(label: string, color: string, width = 640, height = 420) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${color}"/>
          <stop offset="1" stop-color="#111827"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#g)"/>
      <circle cx="${Math.round(width * 0.78)}" cy="${Math.round(height * 0.28)}" r="${Math.round(Math.min(width, height) * 0.14)}" fill="rgba(255,255,255,0.25)"/>
      <path d="M0 ${height} L${Math.round(width * 0.34)} ${Math.round(height * 0.55)} L${Math.round(width * 0.58)} ${Math.round(height * 0.74)} L${width} ${Math.round(height * 0.40)} L${width} ${height} Z" fill="rgba(255,255,255,0.28)"/>
      <text x="32" y="${height - 34}" font-family="Inter, Arial" font-size="38" font-weight="700" fill="white">${label}</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function photo(label: string, color: string, width = 640, height = 420) {
  return {
    type: "photo" as const,
    width,
    height,
    sizes: [{ url: svgImage(label, color, width, height), width, height }],
  };
}

function premiumIcon(color = "#f4c542") {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <defs>
        <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff3a3"/>
          <stop offset="1" stop-color="${color}"/>
        </linearGradient>
      </defs>
      <path d="M16 2.5 19.8 11.8 29.8 12.6 22.2 19.1 24.5 28.8 16 23.6 7.5 28.8 9.8 19.1 2.2 12.6 12.2 11.8Z" fill="url(#p)"/>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const albumPhotos = [
  photo("1", "#2563eb", 640, 420),
  photo("2", "#16a34a", 420, 640),
  photo("3", "#dc2626", 520, 520),
  photo("4", "#ca8a04", 720, 420),
  photo("5", "#9333ea", 420, 720),
  photo("6", "#0891b2", 640, 420),
];

const wideAlbumPhotos = [
  photo("1", "#2563eb", 640, 360),
  photo("2", "#16a34a", 640, 360),
  photo("3", "#dc2626", 640, 360),
  photo("4", "#ca8a04", 640, 360),
  photo("5", "#9333ea", 640, 360),
  photo("6", "#0891b2", 640, 360),
];

function MessageStack({ messages }: { messages: QuoteMessage[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {messages.map((message, index) => {
        const prev = messages[index - 1];
        const next = messages[index + 1];
        const groupFirst = !prev || prev.from.id !== message.from.id;
        const groupLast = !next || next.from.id !== message.from.id;

        return (
          <div key={message.id ?? index} style={{ display: "flex", marginTop: index === 0 ? 0 : groupFirst ? 8 : 2 }}>
            <Message
              message={message}
              groupFirst={groupFirst}
              groupLast={groupLast}
            />
          </div>
        );
      })}
    </div>
  );
}

export const Basic: Story = { args: { message: base } };

export const WithRank: Story = {
  args: {
    message: {
      ...base,
      from: { ...from, rank: "Admin" },
      text: "Message from an admin.",
    },
  },
};

export const Edited: Story = {
  args: { message: { ...base, edited: true, text: "This message was edited." } },
};

export const Long: Story = {
  args: {
    message: {
      ...base,
      text: "A long message that wraps into several lines, so the text flow and the bottom-right timestamp reservation can be checked.",
    },
  },
};

export const MarkdownEntities: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Markdown: **bold**, *italic*, __underline__, ~~strike~~, `code`, ||spoiler||.",
    },
    parseMode: "markdown",
  },
};

export const HtmlEntities: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: 'HTML: <b>bold</b>, <i>italic</i>, <u>underline</u>, <s>strike</s>, <code>code</code>, <a href="https://t.me">link</a>.',
    },
    parseMode: "html",
  },
};

export const ExplicitEntities: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Explicit entities override **markdown** markers.",
      entities: [
        { type: "bold", offset: 0, length: 8 },
        { type: "text_link", offset: 35, length: 8, url: "https://t.me" },
      ],
    },
    parseMode: "markdown",
  },
};

export const CodeBlock: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Example:\n```ts\nconst answer: number = 42;\nfunction greet(name: string) {\n  return `Hi, ${name}`;\n}\n```",
    },
    parseMode: "markdown",
  },
};

export const UnicodeEmoji: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Regular emoji should render without emojiUrl: 😄 🚀 ❤️ 🎯",
    },
  },
};

export const Blockquote_: Story = {
  name: "Blockquote",
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Before quote\n<blockquote>Quoted text with <b>bold</b> and a second line.</blockquote>\nAfter quote",
    },
    parseMode: "html",
  },
};

export const Reply_: Story = {
  name: "Reply",
  args: {
    message: {
      ...base,
      replyMessage: { name: "Michael", text: "Original message" },
      text: "This is a reply.",
    },
  },
};

export const Forwarded_: Story = {
  name: "Forwarded",
  args: {
    message: {
      ...base,
      forwardedFrom: { type: "channel", name: "Digest", username: "digest" },
      text: "Forwarded from a channel.",
    },
  },
};

export const ViaBot: Story = {
  args: { message: { ...base, viaBot: "gif", text: "Sent via inline bot." } },
};

export const InlineButtons_: Story = {
  name: "Inline buttons",
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
      text: "Choose what to open:",
      buttons: [
        [
          { text: "Open site", type: "url", url: "https://example.com", style: { type: "primary" } },
          { text: "Web app", type: "web_app", style: { iconUrl: premiumIcon() } },
        ],
        [
          { text: "Share inline", type: "switch_inline", style: { type: "primary" } },
          { text: "Pay invoice", type: "pay", style: { type: "success" } },
        ],
        [
          { text: "Approve", type: "suggestedMessage", buttonType: "approve", style: { type: "success" } },
          { text: "Decline", type: "suggestedMessage", buttonType: "decline", style: { type: "destructive" } },
        ],
      ],
    },
  },
};

export const WideInlineButtons: Story = {
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
      text: "Short text.",
      buttons: [
        [{ text: "Open generated Storybook preview", type: "url", style: { type: "primary" } }],
        [
          { text: "Approve deployment", type: "suggestedMessage", buttonType: "approve", style: { type: "success" } },
          { text: "Request changes", type: "suggestedMessage", buttonType: "suggestChanges", style: { type: "destructive" } },
        ],
      ],
    },
  },
};

export const InlineButtonsMinWidthAndEllipsis: Story = {
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
      text: "This message is wider than a short keyboard row, so the keyboard must not shrink below the bubble.",
      buttons: [
        [{ text: "OK", type: "callback" }],
        [
          { text: "Premium centered label", type: "web_app", style: { iconUrl: premiumIcon("#38bdf8") } },
          { text: "Request changes", type: "suggestedMessage", buttonType: "suggestChanges", style: { type: "destructive" } },
        ],
      ],
    },
  },
};

export const InlineButtonsEqualColumns: Story = {
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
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
    },
  },
};

export const LinkPreviewPhoto: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "https://telegram.org",
      webPage: {
        url: "https://telegram.org/blog",
        siteName: "Telegram",
        title: "Telegram Blog",
        description: "Recent product updates and platform news from Telegram.",
        photo: { url: svgImage("LINK", "#2563eb", 640, 360), width: 640, height: 360 },
      },
    },
  },
};

export const LinkPreviewSmallPhoto: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Small preview variant",
      webPage: {
        url: "https://example.com/article",
        siteName: "Example",
        title: "Compact preview",
        description: "Square images render to the right of the article text.",
        photo: { url: svgImage("SQ", "#16a34a", 320, 320), width: 320, height: 320 },
        smallPhoto: true,
      },
    },
  },
};

export const LinkPreviewVideo: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Video link preview:",
      webPage: {
        url: "https://video.example/watch",
        siteName: "Video Example",
        title: "Launch recap",
        description: "A video attached to a link preview.",
        video: {
          type: "video",
          width: 640,
          height: 360,
          durationSec: 42,
          file: { url: svgImage("VIDEO", "#0f766e", 640, 360), size: 12_000_000 },
          thumbnail: { url: svgImage("VIDEO", "#0f766e", 640, 360), width: 640, height: 360 },
        },
      },
    },
  },
};

export const LinkPreviewAudio: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Track from a link:",
      webPage: {
        url: "https://music.example/track",
        siteName: "Music Example",
        title: "Audio preview",
        audio: {
          type: "audio",
          durationSec: 194,
          title: "Evening Theme",
          performer: "Telegram Band",
          cover: { url: svgImage("A", "#7c3aed", 320, 320), width: 320, height: 320 },
        },
      },
    },
  },
};

export const LinkPreviewImageOnly: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "https://images.example/photo.jpg",
      webPage: {
        url: "https://images.example/photo.jpg",
        photo: { url: svgImage("PHOTO", "#2563eb", 640, 360), width: 640, height: 360 },
      },
    },
  },
};

export const LinkPreviewInverted: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Preview above the message text.",
      webPage: {
        url: "https://telegram.org/blog",
        siteName: "Telegram",
        title: "Top preview",
        description: "Inverted previews render before the message body.",
        photo: { url: svgImage("TOP", "#0891b2", 640, 360), width: 640, height: 360 },
        inverted: true,
      },
    },
  },
};

export const LinkPreviewDocument: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      text: "Document link:",
      webPage: {
        url: "https://files.example/report.pdf",
        siteName: "Files Example",
        title: "Quarterly report",
        description: "PDF document attached to a preview.",
        document: {
          type: "document",
          fileName: "quarterly-report.pdf",
          mimeType: "application/pdf",
          file: { url: "", size: 1_840_000 },
          thumbnail: { url: svgImage("PDF", "#dc2626", 120, 120), width: 120, height: 120 },
        },
      },
    },
  },
};

export const File: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "document",
        fileName: "fabric-installer-1.1.0.exe",
        file: { url: "", size: Math.round(460.2 * 1024) },
      },
    },
  },
};

export const FileWithThumbnail: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "document",
        fileName: "image-document.jpg",
        mimeType: "image/jpeg",
        file: { url: "", size: 2_400_000 },
        thumbnail: { url: svgImage("JPG", "#2563eb", 120, 120), width: 120, height: 120 },
      },
    },
  },
};

export const MultipleFiles: Story = {
  render: () => (
    <MessageStack
      messages={[
        {
          id: 1,
          from,
          avatar: true,
          date,
          media: { type: "document", fileName: "design-spec.pdf", file: { url: "", size: 1_240_000 } },
        },
        {
          id: 2,
          from,
          avatar: true,
          date,
          media: { type: "document", fileName: "screenshots.zip", file: { url: "", size: 8_420_000 } },
        },
        {
          id: 3,
          from,
          avatar: true,
          date,
          media: { type: "document", fileName: "notes.txt", file: { url: "", size: 14_200 } },
        },
      ]}
    />
  ),
};

export const Photo1: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: albumPhotos[0]!,
    },
  },
};

export const Photo2: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "album", items: albumPhotos.slice(0, 2) },
    },
  },
};

export const Photo3: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "album", items: albumPhotos.slice(0, 3) },
    },
  },
};

export const Photo4: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "album", items: albumPhotos.slice(0, 4) },
    },
  },
};

export const Photo6: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "album", items: wideAlbumPhotos },
      text: "Album caption with **markdown**.",
    },
  },
};

export const MixedAlbum: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "album",
        items: [
          albumPhotos[0]!,
          {
            type: "video",
            width: 640,
            height: 360,
            durationSec: 83,
            file: { url: svgImage("VIDEO", "#0f766e", 640, 360), size: 11_200_000 },
            thumbnail: { url: svgImage("VIDEO", "#0f766e", 640, 360), width: 640, height: 360 },
          },
          {
            type: "animation",
            width: 480,
            height: 360,
            durationSec: 5,
            file: { url: svgImage("GIF", "#7c3aed", 480, 360), size: 3_600_000 },
            thumbnail: { url: svgImage("GIF", "#7c3aed", 480, 360), width: 480, height: 360 },
          },
          albumPhotos[3]!,
        ],
      },
      text: "Mixed album with photo, video and GIF.",
    },
  },
};

export const PaidMediaAlbum: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "paid_media",
        stars: 125,
        mediaCount: 4,
        items: [
          albumPhotos[0]!,
          {
            type: "video",
            width: 640,
            height: 360,
            durationSec: 41,
            file: { url: svgImage("VIDEO", "#0f766e", 640, 360), size: 9_200_000 },
            thumbnail: { url: svgImage("VIDEO", "#0f766e", 640, 360), width: 640, height: 360 },
          },
          albumPhotos[2]!,
          {
            type: "animation",
            width: 480,
            height: 360,
            durationSec: 5,
            file: { url: svgImage("GIF", "#7c3aed", 480, 360), size: 3_600_000 },
            thumbnail: { url: svgImage("GIF", "#7c3aed", 480, 360), width: 480, height: 360 },
          },
        ],
      },
      text: "Subscriber-only media pack.",
    },
  },
};

export const PaidMediaPlaceholder: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "paid_media", stars: 250, mediaCount: 6 },
    },
  },
};

export const Video: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "video",
        width: 640,
        height: 360,
        durationSec: 83,
        file: { url: svgImage("VIDEO", "#0f766e", 640, 360), size: 11_200_000 },
        thumbnail: { url: svgImage("VIDEO", "#0f766e", 640, 360), width: 640, height: 360 },
      },
    },
  },
};

export const AnimationGif: Story = {
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "animation",
        width: 480,
        height: 360,
        durationSec: 5,
        file: { url: svgImage("GIF", "#7c3aed", 480, 360), size: 3_600_000 },
        thumbnail: { url: svgImage("GIF", "#7c3aed", 480, 360), width: 480, height: 360 },
      },
    },
  },
};

export const VideoNote_: Story = {
  name: "Video note",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "video_note",
        length: 190,
        durationSec: 12,
        file: { url: svgImage("NOTE", "#be123c", 320, 320), size: 4_800_000 },
        thumbnail: { url: svgImage("NOTE", "#be123c", 320, 320), width: 320, height: 320 },
      },
    },
  },
};

export const Sticker_: Story = {
  name: "Sticker",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "sticker",
        format: "static",
        width: 512,
        height: 512,
        file: { url: svgImage("STK", "#ea580c", 512, 512), size: 128_000 },
      },
    },
  },
};

export const Voice_: Story = {
  name: "Voice",
  args: { message: { from, avatar: true, date, media: { type: "voice", durationSec: 7 } } },
};

export const Audio_: Story = {
  name: "Audio",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "audio",
        durationSec: 214,
        title: "Northern Lights",
        performer: "Telegram Band",
        cover: { url: svgImage("ALBUM", "#0ea5e9", 320, 320), width: 320, height: 320 },
      },
    },
  },
};

export const Poll_: Story = {
  name: "Poll",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "poll",
        question: "Which renderer should ship first?",
        pollType: "regular",
        totalVoters: 128,
        options: [
          { text: "React components", voterPercent: 64, voters: 82, chosen: true },
          { text: "Legacy render tree", voterPercent: 21, voters: 27 },
          { text: "Both in parallel", voterPercent: 15, voters: 19 },
        ],
      },
    },
  },
};

export const TodoList_: Story = {
  name: "Todo list",
  args: {
    message: {
      from,
      avatar: true,
      date,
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
    },
  },
};

export const Contact_: Story = {
  name: "Contact",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "contact",
        firstName: "Ivan",
        lastName: "Petrov",
        phoneNumber: "+1 202 555 0199",
        userId: 424242,
        photo: { url: svgImage("IP", "#059669", 160, 160), width: 160, height: 160 },
      },
    },
  },
};

export const Dice_: Story = {
  name: "Dice",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: { type: "dice", emoji: "\u{1F3AF}", value: 6 },
    },
  },
};

export const Location_: Story = {
  name: "Location",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "location",
        latitude: 55.75124,
        longitude: 37.61842,
        livePeriodSec: 900,
        preview: { url: svgImage("MAP", "#2563eb", 640, 420), width: 640, height: 420 },
      },
    },
  },
};

export const Venue_: Story = {
  name: "Venue",
  args: {
    message: {
      from,
      avatar: true,
      date,
      media: {
        type: "venue",
        latitude: 55.7601,
        longitude: 37.6187,
        title: "Telegram Coffee",
        address: "Tverskaya Street, 7",
        preview: { url: svgImage("VENUE", "#16a34a", 640, 420), width: 640, height: 420 },
      },
    },
  },
};

export const Game_: Story = {
  name: "Game",
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
      media: {
        type: "game",
        title: "Pixel Runner",
        description: "Beat the top score and share the result back to the chat.",
        photo: { url: svgImage("GAME", "#7c3aed", 640, 360), width: 640, height: 360 },
      },
    },
  },
};

export const Invoice_: Story = {
  name: "Invoice",
  args: {
    message: {
      from: bot,
      avatar: true,
      date,
      media: {
        type: "invoice",
        title: "Premium render pack",
        description: "High resolution export credits for quote images.",
        totalAmount: "$9.99",
        currency: "USD",
        photo: { url: svgImage("PAY", "#dc2626", 640, 360), width: 640, height: 360 },
      },
      buttons: [[{ text: "Pay $9.99", type: "pay", style: { type: "success" } }]],
    },
  },
};

export const Conversation: Story = {
  render: () => (
    <MessageStack
      messages={[
        {
          id: 1,
          from,
          avatar: true,
          date,
          text: "Can you check the new layout? I moved text entities and media into components.",
        },
        {
          id: 2,
          from,
          avatar: true,
          date,
          text: "Markdown still works: **bold**, `code`, and ||spoiler||.",
        },
        {
          id: 3,
          from: alice,
          avatar: true,
          date,
          replyMessage: { name: "Vsevolod O.", text: "Can you check the new layout?" },
          text: "Looks good. The album should fill the bubble width.",
        },
        {
          id: 4,
          from: alice,
          avatar: true,
          date,
          media: { type: "album", items: albumPhotos.slice(0, 3) },
          text: "Three photos with a caption.",
        },
        {
          id: 5,
          from: bot,
          avatar: true,
          date,
          text: "Build finished. Pick a target:",
          buttons: [
            [
              { text: "Preview", type: "web_app", style: { iconUrl: premiumIcon("#38bdf8") } },
              { text: "Open PR", type: "url", url: "https://example.com/pr", style: { type: "primary" } },
            ],
            [{ text: "Deploy", type: "callback", style: { type: "success" } }],
          ],
        },
        {
          id: 6,
          from,
          avatar: true,
          date,
          media: {
            type: "document",
            fileName: "storybook-report.zip",
            file: { url: "", size: 8_420_000 },
          },
        },
        {
          id: 7,
          from: alice,
          avatar: true,
          date,
          media: {
            type: "video",
            width: 640,
            height: 360,
            durationSec: 83,
            file: { url: svgImage("VIDEO", "#0f766e", 640, 360), size: 11_200_000 },
            thumbnail: { url: svgImage("VIDEO", "#0f766e", 640, 360), width: 640, height: 360 },
          },
        },
      ]}
    />
  ),
};
