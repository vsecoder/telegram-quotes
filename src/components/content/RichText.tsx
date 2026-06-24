/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { quoteGlyphDataUri } from "../../render/icons.js";
import { highlight, CODE_BG } from "../../render/highlight.js";
import type { MessageEntity } from "../../types/index.js";
import type { TgTokens } from "../theme.js";

type RichNode = React.ReactNode;

const FONT_FAMILY = 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';
const MONO_FAMILY = "Mono, MonoCyr, monospace";

interface CharAttr {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  code: boolean;
  spoiler: boolean;
  link: boolean;
}

interface Token {
  text: string;
  attr: CharAttr;
}

interface EmojiSegment {
  start: number;
  end: number;
  url: string;
}

interface BlockSegment {
  start: number;
  end: number;
  kind: "pre" | "quote";
  language?: string | undefined;
}

const emptyAttr = (): CharAttr => ({
  bold: false,
  italic: false,
  underline: false,
  strike: false,
  code: false,
  spoiler: false,
  link: false,
});

const sameAttr = (a: CharAttr, b: CharAttr): boolean =>
  a.bold === b.bold &&
  a.italic === b.italic &&
  a.underline === b.underline &&
  a.strike === b.strike &&
  a.code === b.code &&
  a.spoiler === b.spoiler &&
  a.link === b.link;

function applyEntity(attr: CharAttr, type: MessageEntity["type"]): void {
  switch (type) {
    case "bold":
      attr.bold = true;
      break;
    case "italic":
      attr.italic = true;
      break;
    case "underline":
      attr.underline = true;
      break;
    case "strikethrough":
      attr.strike = true;
      break;
    case "code":
      attr.code = true;
      break;
    case "spoiler":
      attr.spoiler = true;
      break;
    case "text_link":
    case "url":
    case "text_mention":
    case "mention":
    case "hashtag":
    case "cashtag":
    case "bot_command":
    case "email":
    case "phone_number":
      attr.link = true;
      break;
    default:
      break;
  }
}

function styleFor(attr: CharAttr, tokens: TgTokens): React.CSSProperties {
  const style: React.CSSProperties = {
    display: "flex",
    fontFamily: attr.code ? MONO_FAMILY : FONT_FAMILY,
    fontWeight: attr.bold ? 600 : 400,
    fontStyle: attr.italic ? "italic" : "normal",
    color: attr.link ? tokens.accent : tokens.text,
    whiteSpace: "pre",
    wordBreak: "break-word",
    overflowWrap: "anywhere",
  };

  const deco: string[] = [];
  if (attr.underline) deco.push("underline");
  if (attr.strike) deco.push("line-through");
  if (deco.length) style.textDecoration = deco.join(" ");

  if (attr.code) {
    style.backgroundColor = "rgba(255,255,255,0.10)";
    style.padding = "0 4px";
    style.borderRadius = 4;
    style.fontSize = 15;
  }

  if (attr.spoiler) {
    style.backgroundColor = "rgba(255,255,255,0.18)";
    style.borderRadius = 4;
  }

  return style;
}

/**
 * Is this character (or first cp of a grapheme) an emoji-likely codepoint?
 * Loose check - matches Satori's emoji detection well enough to put emoji
 * graphemes into their own spans (Satori embeds at most one <image> per span,
 * which would otherwise leave most emojis as boxes).
 */
function isEmojiCodepoint(cp: number): boolean {
  return (
    (cp >= 0x1f000 && cp <= 0x1ffff) ||
    (cp >= 0x2600 && cp <= 0x27bf) ||
    (cp >= 0x2300 && cp <= 0x23ff) ||
    cp === 0x231a ||
    cp === 0x231b
  );
}

function tokenize(text: string, attrs: CharAttr[]): Token[] {
  const tokens: Token[] = [];
  let buf = "";
  let bufAttr = attrs[0] ?? emptyAttr();

  const flush = () => {
    if (buf) tokens.push({ text: buf.replace(/\t/g, "    ").replace(/ /g, "\u00A0"), attr: bufAttr });
    buf = "";
  };

  // Walk codepoint-by-codepoint so an emoji surrogate pair lands as one unit.
  // We use a while loop (not for-of) because emoji + variation-selector spans
  // multiple codepoints and we need to skip them manually.
  let i = 0;
  while (i < text.length) {
    const cp = text.codePointAt(i) ?? 0;
    const grapheme = String.fromCodePoint(cp);
    const a = attrs[i] ?? emptyAttr();
    const isEmoji = isEmojiCodepoint(cp);
    const ch = grapheme;
    const step = grapheme.length;

    if (ch === "\n") {
      flush();
      tokens.push({ text: "\n", attr: a });
      bufAttr = attrs[i + step] ?? a;
      i += step;
      continue;
    }

    // Put each emoji into its own span so Satori's loader image lands per emoji.
    if (isEmoji) {
      flush();
      // Pull a trailing variation selector (U+FE0F) into the same emoji span
      // so the joined codepoint sequence matches twemoji's filename.
      let token = grapheme;
      let next = i + step;
      if (text.charCodeAt(next) === 0xfe0f) {
        token += "️";
        next += 1;
      }
      tokens.push({ text: token, attr: a });
      bufAttr = attrs[next] ?? a;
      i = next;
      continue;
    }

    if (buf && !sameAttr(a, bufAttr)) {
      flush();
      bufAttr = a;
    } else if (!buf) {
      bufAttr = a;
    }

    buf += ch;
    if (ch === " ") {
      flush();
      bufAttr = attrs[i + step] ?? a;
    }
    i += step;
  }

  flush();
  return tokens;
}

function renderSlice(text: string, attrs: CharAttr[], tokens: TgTokens, keyPrefix: string): RichNode[] {
  return tokenize(text, attrs).map((token, index) =>
    token.text === "\n" ? (
      <div key={`${keyPrefix}-br-${index}`} style={{ width: "100%", height: 0 }} />
    ) : (
      <span key={`${keyPrefix}-s-${index}`} style={styleFor(token.attr, tokens)}>
        {token.text}
      </span>
    )
  );
}

function codeNodes(code: string): RichNode[] {
  const out: RichNode[] = [];
  let key = 0;
  const preserveCodeSpaces = (value: string) => value.replace(/\t/g, "\u00A0\u00A0\u00A0\u00A0").replace(/ /g, "\u00A0");

  for (const run of highlight(code)) {
    const parts = run.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) out.push(<div key={`br-${key++}`} style={{ width: "100%", height: 0 }} />);
      if (part !== "") {
        out.push(
          <span key={`c-${key++}`} style={{ display: "flex", fontFamily: MONO_FAMILY, color: run.color, whiteSpace: "pre-wrap" }}>
            {preserveCodeSpaces(part)}
          </span>
        );
      }
    });
  }

  return out;
}

function CodeBlock({ code, language }: { code: string; language?: string | undefined }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        // Size by content, don't stretch the bubble (in Satori/Yoga alignSelf
        // stretch == width:100%, which inflates the parent to its maxWidth).
        alignSelf: "flex-start",
        maxWidth: 432,
        backgroundColor: CODE_BG,
        borderRadius: 8,
        overflow: "hidden",
        marginTop: 2,
        marginBottom: 2,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          paddingLeft: 10,
          paddingRight: 10,
          paddingTop: 5,
          paddingBottom: 5,
          backgroundColor: "rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ display: "flex", fontFamily: MONO_FAMILY, fontSize: 12, color: "#7f848e" }}>
          {language || "code"}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          paddingLeft: 10,
          paddingRight: 10,
          paddingTop: 8,
          paddingBottom: 8,
          fontSize: 14,
          lineHeight: "19px",
        }}
      >
        {codeNodes(code.replace(/\n$/, ""))}
      </div>
    </div>
  );
}

function Blockquote({ children, tokens }: { children: RichNode[]; tokens: TgTokens }) {
  return (
    <div
      style={{
        display: "flex",
        alignSelf: "flex-start",
        maxWidth: 432,
        position: "relative",
        backgroundColor: "rgba(255,255,255,0.06)",
        borderTopRightRadius: 6,
        borderBottomRightRadius: 6,
        marginTop: 2,
        marginBottom: 2,
        overflow: "hidden",
      }}
    >
      <div style={{ width: 3, alignSelf: "stretch", backgroundColor: tokens.accent }} />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          // Don't use flexGrow here - it inflates the quote to the bubble width.
          alignItems: "baseline",
          paddingLeft: 8,
          paddingRight: 20,
          paddingTop: 4,
          paddingBottom: 4,
          fontSize: 16,
          lineHeight: "21px",
        }}
      >
        {children}
      </div>
      <img
        src={quoteGlyphDataUri(tokens.accent)}
        width={11}
        height={9}
        style={{ position: "absolute", top: 5, right: 6, width: 11, height: 9 }}
      />
    </div>
  );
}

export function renderRichTextReact(
  text: string,
  entities: MessageEntity[] | undefined,
  tokens: TgTokens,
  emojiSize = 20
): RichNode[] {
  const normalizedText = text.replace(/\r\n?/g, "\n");
  const n = normalizedText.length;
  if (n === 0) return [];

  const attrs: CharAttr[] = Array.from({ length: n }, emptyAttr);
  const emojis: EmojiSegment[] = [];
  const blocks: BlockSegment[] = [];

  for (const entity of entities ?? []) {
    const start = Math.max(0, Math.min(n, entity.offset));
    const end = Math.max(start, Math.min(n, entity.offset + entity.length));

    if (entity.type === "custom_emoji" && entity.emojiUrl) {
      emojis.push({ start, end, url: entity.emojiUrl });
      continue;
    }
    if (entity.type === "pre") {
      blocks.push({ start, end, kind: "pre", language: entity.language });
      continue;
    }
    if (entity.type === "blockquote" || entity.type === "expandable_blockquote") {
      blocks.push({ start, end, kind: "quote" });
      continue;
    }

    for (let i = start; i < end; i++) applyEntity(attrs[i]!, entity.type);
  }

  emojis.sort((a, b) => a.start - b.start);
  blocks.sort((a, b) => a.start - b.start);

  const inlineRange = (a: number, b: number, keyPrefix: string): RichNode[] => {
    const out: RichNode[] = [];
    let cur = a;

    emojis.forEach((seg, index) => {
      if (seg.start < a || seg.end > b) return;
      if (seg.start > cur) {
        out.push(...renderSlice(normalizedText.slice(cur, seg.start), attrs.slice(cur, seg.start), tokens, `${keyPrefix}-${index}`));
      }
      out.push(
        <img
          key={`${keyPrefix}-emoji-${index}`}
          src={normalizeImageSrc(seg.url)}
          width={emojiSize}
          height={emojiSize}
          style={{ width: emojiSize, height: emojiSize, marginBottom: -3 }}
        />
      );
      cur = Math.max(cur, seg.end);
    });

    if (cur < b) out.push(...renderSlice(normalizedText.slice(cur, b), attrs.slice(cur, b), tokens, `${keyPrefix}-tail`));
    return out;
  };

  if (blocks.length === 0) return inlineRange(0, n, "rt");

  const out: RichNode[] = [];
  let cur = 0;

  blocks.forEach((block, index) => {
    if (block.start > cur) out.push(...inlineRange(cur, block.start, `before-${index}`));
    if (block.kind === "pre") {
      out.push(<CodeBlock key={`pre-${index}`} code={normalizedText.slice(block.start, block.end)} language={block.language} />);
    } else {
      out.push(
        <Blockquote key={`quote-${index}`} tokens={tokens}>
          {inlineRange(block.start, block.end, `quote-${index}`)}
        </Blockquote>
      );
    }
    cur = Math.max(cur, block.end);
  });

  if (cur < n) out.push(...inlineRange(cur, n, "after"));
  return out;
}

/** A segment of rich content: either an inline run (text/spans/emoji) or a block. */
export type RichSegment =
  | { kind: "inline"; nodes: RichNode[] }
  | { kind: "block"; node: RichNode };

/**
 * Same as renderRichTextReact, but splits the result into segments. Useful for
 * TextContent so it can lay inline runs as flex-wrap rows and blocks (code/
 * blockquote) as their own siblings in a column - otherwise a block inside a
 * flex-wrap row distends the row to its maxWidth.
 */
export function splitRichSegments(
  text: string,
  entities: MessageEntity[] | undefined,
  tokens: TgTokens,
  emojiSize = 20
): RichSegment[] {
  const all = renderRichTextReact(text, entities, tokens, emojiSize);
  const segments: RichSegment[] = [];
  let inlineBuf: RichNode[] = [];
  const flush = () => {
    if (inlineBuf.length > 0) {
      segments.push({ kind: "inline", nodes: inlineBuf });
      inlineBuf = [];
    }
  };
  for (const node of all) {
    if (React.isValidElement(node)) {
      const type = node.type as unknown;
      if (type === CodeBlock || type === Blockquote) {
        flush();
        segments.push({ kind: "block", node });
        continue;
      }
      // A line-break div in our token stream uses width:"100%" - which would
      // distend its containing flex-wrap row to the bubble's maxWidth. Split
      // the inline run into separate paragraphs instead.
      const style = (node.props as { style?: { width?: string | number; height?: number } }).style;
      if (style && style.width === "100%" && style.height === 0) {
        flush();
        continue;
      }
    }
    inlineBuf.push(node);
  }
  flush();
  return segments;
}
