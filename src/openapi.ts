/**
 * OpenAPI 3.0 document for the quote rendering API.
 *
 * Kept in sync with the TypeScript schema in src/types. Served as interactive
 * docs via swagger-ui-express at /docs and as raw JSON at /openapi.json.
 */

import type { OpenAPIV3 } from "./types/openapi-types.js";

const colorSchema: OpenAPIV3.SchemaObject = {
  type: "string",
  description:
    'Color: hex ("#1b1429"), rgb/rgba, Telegram name-color index, or "transparent".',
  example: "#1b1429",
};

const fileRef: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["url"],
  properties: {
    url: {
      type: "string",
      description:
        "Image source: http(s) URL, data: URI, or raw base64 (png/webp/jpeg/gif; format auto-detected).",
    },
    fileId: { type: "string", description: "Original Bot API file_id, if known." },
    size: { type: "integer", description: "Size in bytes, if known." },
  },
};

const photoSize: OpenAPIV3.SchemaObject = {
  allOf: [
    { $ref: "#/components/schemas/FileRef" },
    {
      type: "object",
      required: ["width", "height"],
      properties: {
        width: { type: "integer" },
        height: { type: "integer" },
      },
    },
  ],
};

const messageEntity: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["type", "offset", "length"],
  description:
    "Text formatting entity (1:1 with Bot API MessageEntity). offset/length are in UTF-16 code units.",
  properties: {
    type: {
      type: "string",
      enum: [
        "mention",
        "hashtag",
        "cashtag",
        "bot_command",
        "url",
        "email",
        "phone_number",
        "bold",
        "italic",
        "underline",
        "strikethrough",
        "spoiler",
        "blockquote",
        "expandable_blockquote",
        "code",
        "pre",
        "text_link",
        "text_mention",
        "custom_emoji",
      ],
    },
    offset: { type: "integer" },
    length: { type: "integer" },
    language: { type: "string", description: "For type=pre." },
    url: { type: "string", description: "For type=text_link." },
    user: {
      type: "object",
      description: "For type=text_mention.",
      properties: {
        id: { type: "integer" },
        name: { type: "string" },
      },
    },
    customEmojiId: { type: "string", description: "For type=custom_emoji." },
    emojiUrl: { type: "string", description: "Optional sprite URL for custom_emoji." },
  },
};

const sender: OpenAPIV3.SchemaObject = {
  type: "object",
  description:
    "Message author. Pass id+name directly, or pass username only and /render will try to resolve display name and avatar from the public t.me page.",
  anyOf: [
    { type: "object", required: ["id", "name"] },
    { type: "object", required: ["username"] },
  ],
  properties: {
    id: { type: "integer", description: "Used to pick the accent color and group messages. Optional when username is provided." },
    name: { type: "string", description: '"First Last" or channel/group title. Optional when username is provided.' },
    kind: {
      type: "string",
      enum: ["user", "bot", "channel", "group", "anonymous"],
      default: "user",
    },
    username: { type: "string", description: '@username with or without the leading "@". Used for public t.me profile resolution.' },
    photo: {
      type: "object",
      properties: {
        image: { $ref: "#/components/schemas/PhotoSize" },
        initials: { type: "string" },
      },
    },
    color: {
      description: "Accent color: palette index (integer) or explicit color string.",
      oneOf: [{ type: "integer" }, { type: "string" }],
    },
    emojiStatus: { type: "string" },
    rank: { type: "string" },
    isPremium: { type: "boolean" },
    isVerified: { type: "boolean" },
    isScam: { type: "boolean" },
    isFake: { type: "boolean" },
  },
};

const media: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["type"],
  description:
    "Attachment, discriminated by `type`. Renderable subset of Telegram media.",
  discriminator: { propertyName: "type" },
  properties: {
    type: {
      type: "string",
      enum: [
        "photo",
        "album",
        "paid_media",
        "sticker",
        "animation",
        "video",
        "video_note",
        "voice",
        "audio",
        "document",
        "poll",
        "todo",
        "contact",
        "dice",
        "location",
        "venue",
        "game",
        "invoice",
      ],
    },
    // Common / per-type fields (kept flat for documentation brevity).
    width: { type: "integer" },
    height: { type: "integer" },
    sizes: { type: "array", items: { $ref: "#/components/schemas/PhotoSize" } },
    items: {
      type: "array",
      description: "album/paid_media: grouped photos/videos/animations; todo: checklist items.",
      items: {
        oneOf: [
          { $ref: "#/components/schemas/MessageMedia" },
          {
            type: "object",
            required: ["id", "title"],
            properties: {
              id: { type: "integer" },
              title: { type: "string" },
              entities: { type: "array", items: { $ref: "#/components/schemas/MessageEntity" } },
              completed: { type: "boolean" },
              completedByName: { type: "string" },
            },
          },
        ],
      },
    },
    file: { $ref: "#/components/schemas/FileRef" },
    thumbnail: { $ref: "#/components/schemas/PhotoSize" },
    format: { type: "string", enum: ["static", "animated", "video"], description: "sticker." },
    emoji: { type: "string", description: "sticker/dice." },
    setName: { type: "string", description: "sticker." },
    durationSec: { type: "integer", description: "animation/video/video_note/voice/audio." },
    spoiler: { type: "boolean" },
    length: { type: "integer", description: "video_note diameter." },
    waveform: { type: "array", items: { type: "integer" }, description: "voice." },
    title: { type: "string", description: "audio/venue/game/invoice/todo." },
    titleEntities: { type: "array", items: { $ref: "#/components/schemas/MessageEntity" }, description: "todo title entities." },
    fileName: { type: "string", description: "audio/document." },
    performer: { type: "string", description: "audio." },
    cover: { $ref: "#/components/schemas/PhotoSize" },
    mimeType: { type: "string", description: "document." },
    question: { type: "string", description: "poll." },
    options: {
      type: "array",
      description: "poll options.",
      items: {
        type: "object",
        properties: {
          text: { type: "string" },
          voterPercent: { type: "integer" },
          voters: { type: "integer" },
          chosen: { type: "boolean" },
        },
      },
    },
    pollType: { type: "string", enum: ["regular", "quiz"] },
    anonymous: { type: "boolean" },
    multipleAnswers: { type: "boolean" },
    totalVoters: { type: "integer" },
    closed: { type: "boolean" },
    othersCanAppend: { type: "boolean", description: "todo." },
    othersCanComplete: { type: "boolean", description: "todo." },
    phoneNumber: { type: "string", description: "contact." },
    firstName: { type: "string", description: "contact." },
    lastName: { type: "string", description: "contact." },
    userId: { type: "integer", description: "contact." },
    value: { type: "integer", description: "dice value." },
    latitude: { type: "number", description: "location/venue." },
    longitude: { type: "number", description: "location/venue." },
    livePeriodSec: { type: "integer", description: "location." },
    address: { type: "string", description: "venue." },
    description: { type: "string", description: "game/invoice." },
    totalAmount: { type: "string", description: "invoice formatted amount." },
    currency: { type: "string", description: "invoice." },
    photo: { $ref: "#/components/schemas/PhotoSize" },
    preview: { $ref: "#/components/schemas/PhotoSize" },
    stars: { type: "integer", description: "paid_media Telegram Stars amount." },
    mediaCount: { type: "integer", description: "paid_media total locked media count." },
    unlockText: { type: "string", description: 'paid_media action label, defaults to "Unlock".' },
  },
};

const replyMessage: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["name"],
  properties: {
    id: { type: "integer" },
    name: { type: "string" },
    color: colorSchema,
    text: { type: "string" },
    entities: { type: "array", items: { $ref: "#/components/schemas/MessageEntity" } },
    mediaType: { type: "string" },
    thumbnailUrl: { type: "string" },
  },
};

const forwardOrigin: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["type"],
  discriminator: { propertyName: "type" },
  properties: {
    type: { type: "string", enum: ["user", "hidden_user", "chat", "channel"] },
    name: { type: "string" },
    username: { type: "string" },
    authorSignature: { type: "string" },
    messageId: { type: "integer" },
    date: { type: "integer", description: "Unix time, seconds." },
  },
};

const reaction: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["kind", "count"],
  properties: {
    kind: { type: "string", enum: ["emoji", "custom_emoji", "paid"] },
    emoji: { type: "string" },
    customEmojiId: { type: "string" },
    emojiUrl: { type: "string" },
    count: { type: "integer" },
  },
};

const webPagePreview: OpenAPIV3.SchemaObject = {
  type: "object",
  description:
    "Telegram-style link preview. Supports article text plus photo/video/audio/document nested media and an optional quick button.",
  properties: {
    url: { type: "string", description: "Target URL; also used as site-name fallback." },
    siteName: { type: "string", description: "Site name shown in accent color." },
    title: { type: "string" },
    description: { type: "string" },
    photo: { $ref: "#/components/schemas/PhotoSize" },
    video: { $ref: "#/components/schemas/MessageMedia" },
    audio: { $ref: "#/components/schemas/MessageMedia" },
    document: { $ref: "#/components/schemas/MessageMedia" },
    smallPhoto: { type: "boolean", description: "Render photo as an 80px square on the right." },
    button: { $ref: "#/components/schemas/InlineButton" },
    inverted: { type: "boolean", description: "Show the preview above message text." },
  },
};

const quoteMessage: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["from"],
  properties: {
    id: { type: "integer" },
    from: { $ref: "#/components/schemas/MessageSender" },
    avatar: { type: "boolean" },
    showAuthor: { type: "boolean", default: true },
    text: { type: "string" },
    entities: { type: "array", items: { $ref: "#/components/schemas/MessageEntity" } },
    media: { $ref: "#/components/schemas/MessageMedia" },
    replyMessage: { $ref: "#/components/schemas/ReplyMessage" },
    replyQuote: {
      type: "object",
      required: ["text"],
      properties: {
        text: { type: "string" },
        entities: { type: "array", items: { $ref: "#/components/schemas/MessageEntity" } },
        position: { type: "integer" },
      },
    },
    forwardedFrom: { $ref: "#/components/schemas/ForwardOrigin" },
    viaBot: { type: "string" },
    date: { type: "integer", description: "Unix time, seconds." },
    edited: { type: "boolean" },
    reactions: { type: "array", items: { $ref: "#/components/schemas/Reaction" } },
    webPage: { $ref: "#/components/schemas/WebPagePreview" },
    buttons: {
      type: "array",
      description: "Inline keyboard: rows of buttons.",
      items: { type: "array", items: { $ref: "#/components/schemas/InlineButton" } },
    },
    color: colorSchema,
  },
};

const inlineButton: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["text"],
  description:
    "Inline keyboard button. Rows are rendered as equal-width columns; long labels are truncated with an ellipsis.",
  properties: {
    text: { type: "string", description: "Button label." },
    type: {
      type: "string",
      default: "callback",
      enum: [
        "url",
        "callback",
        "web_app",
        "webView",
        "simpleWebView",
        "switch_inline",
        "switch_inline_current",
        "switchBotInline",
        "login",
        "urlAuth",
        "pay",
        "buy",
        "receipt",
        "copy",
        "suggestedMessage",
        "giftOffer",
        "noForwardsRequest",
        "openThread",
      ],
    },
    url: { type: "string", description: "Target URL for url / web_app / login-like buttons." },
    style: { $ref: "#/components/schemas/InlineButtonStyle" },
    buttonType: {
      type: "string",
      description: "Subtype for suggestedMessage / giftOffer / noForwardsRequest buttons.",
      enum: ["approve", "decline", "suggestChanges", "accept", "reject"],
    },
  },
};

const inlineButtonStyle: OpenAPIV3.SchemaObject = {
  type: "object",
  description: "Optional Telegram-style tint and custom/premium icon for an inline button.",
  properties: {
    type: {
      type: "string",
      description: "Button tint.",
      enum: ["primary", "success", "destructive"],
    },
    iconId: {
      type: "string",
      description: "Telegram custom emoji document id. Kept for API compatibility; pass iconUrl for deterministic rendering.",
    },
    iconUrl: {
      type: "string",
      description: "Ready-to-render icon image URL/data URI, e.g. a premium custom emoji sprite.",
    },
  },
};

const quoteRequest: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["messages"],
  properties: {
    type: { type: "string", enum: ["quote", "single"], default: "quote" },
    format: { type: "string", enum: ["png", "webp", "svg"], default: "png" },
    theme: { type: "string", enum: ["light", "dark"], default: "dark" },
    parseMode: { type: "string", enum: ["markdown", "html", "none"], default: "markdown" },
    backgroundColor: colorSchema,
    width: { type: "integer" },
    height: { type: "integer" },
    scale: { type: "number", minimum: 1, maximum: 3 },
    padding: { type: "integer" },
    emojiBrand: {
      type: "string",
      enum: ["apple", "google", "twitter", "telegram", "blob", "noto", "openmoji"],
    },
    hideAvatars: { type: "boolean" },
    showTimestamps: { type: "boolean" },
    messages: {
      type: "array",
      minItems: 1,
      items: { $ref: "#/components/schemas/QuoteMessage" },
    },
  },
};

const errorResponse: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["error"],
  properties: {
    error: { type: "string" },
    details: { type: "array", items: { type: "string" } },
  },
};

export const openapiDocument: OpenAPIV3.Document = {
  openapi: "3.0.3",
  info: {
    title: "Telegram Quotes API",
    version: "0.1.0",
    description:
      "Renders Telegram-style messages (JSON) into quote images via Satori + resvg.",
  },
  servers: [{ url: "/", description: "Current host" }],
  tags: [
    { name: "render", description: "Quote rendering" },
    { name: "system", description: "Health and metadata" },
  ],
  paths: {
    "/health": {
      get: {
        tags: ["system"],
        summary: "Liveness probe",
        responses: {
          "200": {
            description: "Service is up",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    version: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/render": {
      post: {
        tags: ["render"],
        summary: "Render messages into a quote image",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/QuoteRequest" },
              examples: {
                text: {
                  summary: "Single text message",
                  value: {
                    type: "single",
                    backgroundColor: "#1b1429",
                    messages: [
                      {
                        from: { id: 1, name: "Telegram", color: 1 },
                        text: "Hello, world!",
                      },
                    ],
                  },
                },
                buttons: {
                  summary: "Inline keyboard with tints and a premium icon",
                  value: {
                    type: "single",
                    backgroundColor: "#0e1621",
                    messages: [
                      {
                        from: { id: 2, name: "Release Bot", color: 1 },
                        text: "Choose an action:",
                        buttons: [
                          [
                            { text: "Open site", type: "url", url: "https://t.me", style: { type: "primary" } },
                            { text: "Premium preview", type: "web_app", style: { iconUrl: "data:image/svg+xml;utf8,<svg/>" } },
                          ],
                          [
                            { text: "Approve", type: "suggestedMessage", buttonType: "approve", style: { type: "success" } },
                            { text: "Request changes", type: "suggestedMessage", buttonType: "suggestChanges", style: { type: "destructive" } },
                          ],
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Rendered image",
            content: {
              "image/png": { schema: { type: "string", format: "binary" } },
              "image/webp": { schema: { type: "string", format: "binary" } },
              "image/svg+xml": { schema: { type: "string" } },
            },
          },
          "400": {
            description: "Invalid request body",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
          "500": {
            description: "Render failure",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Color: colorSchema,
      FileRef: fileRef,
      PhotoSize: photoSize,
      MessageEntity: messageEntity,
      MessageSender: sender,
      MessageMedia: media,
      ReplyMessage: replyMessage,
      ForwardOrigin: forwardOrigin,
      Reaction: reaction,
      InlineButton: inlineButton,
      InlineButtonStyle: inlineButtonStyle,
      WebPagePreview: webPagePreview,
      QuoteMessage: quoteMessage,
      QuoteRequest: quoteRequest,
      Error: errorResponse,
    },
  },
};
