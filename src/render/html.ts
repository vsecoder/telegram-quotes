/**
 * HTML -> MessageEntity[] parser (Telegram parse_mode "HTML" flavor).
 *
 *   <b>/<strong>          -> bold
 *   <i>/<em>              -> italic
 *   <u>/<ins>             -> underline
 *   <s>/<strike>/<del>    -> strikethrough
 *   <span class="tg-spoiler">, <tg-spoiler> -> spoiler
 *   <code>                -> code
 *   <pre>                 -> pre
 *   <blockquote>          -> blockquote
 *   <a href="...">        -> text_link
 *   <tg-emoji emoji-id=".."> -> custom_emoji
 *   <br>                  -> newline
 *
 * Offsets/lengths are in UTF-16 code units. Unknown tags are ignored (their
 * text content is kept). HTML entities (&amp; &lt; &gt; &quot; &#39; &nbsp;)
 * are decoded.
 */

import type { MessageEntity } from "../types/index.js";
import type { ParsedText } from "./markdown.js";

type EntityType = MessageEntity["type"];

const TAG_TYPE: Record<string, EntityType> = {
  b: "bold",
  strong: "bold",
  i: "italic",
  em: "italic",
  u: "underline",
  ins: "underline",
  s: "strikethrough",
  strike: "strikethrough",
  del: "strikethrough",
  code: "code",
  pre: "pre",
  blockquote: "blockquote",
  "tg-spoiler": "spoiler",
};

interface OpenTag {
  tag: string;
  type: EntityType;
  start: number;
  attrs: Record<string, string>;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, "\u00A0")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&");
}

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z_:][\w:-]*)\s*=\s*("([^"]*)"|'([^']*)')/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    attrs[m[1]!.toLowerCase()] = decodeEntities(m[3] ?? m[4] ?? "");
  }
  return attrs;
}

export function parseHtml(input: string): ParsedText {
  let out = "";
  const entities: MessageEntity[] = [];
  const stack: OpenTag[] = [];
  const tagRe = /<\/?([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)\/?>/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(input))) {
    // Text before this tag.
    if (m.index > last) out += decodeEntities(input.slice(last, m.index));
    last = tagRe.lastIndex;

    const raw = m[0]!;
    const name = m[1]!.toLowerCase();
    const isClose = raw.startsWith("</");

    if (name === "br") {
      out += "\n";
      continue;
    }
    if (name === "span") {
      // Only span.tg-spoiler is meaningful.
      if (isClose) {
        closeTag(stack, entities, out.length, "span");
      } else {
        const attrs = parseAttrs(m[2] ?? "");
        if ((attrs["class"] ?? "").includes("tg-spoiler")) {
          stack.push({ tag: "span", type: "spoiler", start: out.length, attrs });
        } else {
          stack.push({ tag: "span", type: "spoiler", start: out.length, attrs: { __ignore: "1" } });
        }
      }
      continue;
    }
    if (name === "a") {
      if (isClose) closeTag(stack, entities, out.length, "a");
      else stack.push({ tag: "a", type: "text_link", start: out.length, attrs: parseAttrs(m[2] ?? "") });
      continue;
    }
    if (name === "tg-emoji") {
      if (isClose) closeTag(stack, entities, out.length, "tg-emoji");
      else stack.push({ tag: "tg-emoji", type: "custom_emoji", start: out.length, attrs: parseAttrs(m[2] ?? "") });
      continue;
    }
    if (name === "code") {
      if (isClose) {
        closeTag(stack, entities, out.length, "code");
      } else {
        const attrs = parseAttrs(m[2] ?? "");
        // <pre><code class="language-x"> - capture the language on the pre and
        // skip the inner code entity (the whole pre is a code block).
        const pre = [...stack].reverse().find((t) => t.tag === "pre");
        if (pre) {
          const lang = /language-([\w+-]+)/.exec(attrs["class"] ?? "")?.[1];
          if (lang) pre.attrs["language"] = lang;
          stack.push({ tag: "code", type: "code", start: out.length, attrs: { __ignore: "1" } });
        } else {
          stack.push({ tag: "code", type: "code", start: out.length, attrs });
        }
      }
      continue;
    }

    const type = TAG_TYPE[name];
    if (!type) continue; // unknown tag: keep its text, drop the tag
    if (isClose) closeTag(stack, entities, out.length, name);
    else stack.push({ tag: name, type, start: out.length, attrs: parseAttrs(m[2] ?? "") });
  }
  if (last < input.length) out += decodeEntities(input.slice(last));

  entities.sort((a, b) => a.offset - b.offset || b.length - a.length);
  return { text: out, entities };
}

/** Pop the nearest open tag matching `name` and emit its entity. */
function closeTag(stack: OpenTag[], entities: MessageEntity[], end: number, name: string): void {
  for (let i = stack.length - 1; i >= 0; i--) {
    if (stack[i]!.tag !== name) continue;
    const open = stack.splice(i, 1)[0]!;
    if (open.attrs["__ignore"]) return;
    const length = end - open.start;
    if (length <= 0) return;

    if (open.type === "pre") {
      const lang = open.attrs["language"];
      const e: MessageEntity = { type: "pre", offset: open.start, length };
      if (lang) (e as { language?: string }).language = lang;
      entities.push(e);
    } else if (open.type === "text_link") {
      const url = open.attrs["href"];
      if (url) entities.push({ type: "text_link", offset: open.start, length, url });
    } else if (open.type === "custom_emoji") {
      const id = open.attrs["emoji-id"] ?? open.attrs["emoji_id"] ?? "";
      entities.push({ type: "custom_emoji", offset: open.start, length, customEmojiId: id });
    } else {
      entities.push({ type: open.type, offset: open.start, length } as MessageEntity);
    }
    return;
  }
}
