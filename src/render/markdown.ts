/**
 * Markdown -> MessageEntity[] parser.
 *
 * A pragmatic common-Markdown flavor (not strict Telegram MarkdownV2):
 *   **bold**            -> bold
 *   *italic* / _italic_ -> italic
 *   __underline__       -> underline
 *   ~~strike~~          -> strikethrough
 *   ||spoiler||         -> spoiler
 *   `code`              -> code (no nested formatting)
 *   ```lang\n...```     -> pre  (optional language on the fence line)
 *   [text](url)         -> text_link
 *
 * Offsets/lengths are emitted in UTF-16 code units (JS string units), matching
 * the Bot API entity convention. Unclosed markers are treated as literal text.
 */

import type { MessageEntity } from "../types/index.js";

interface OpenMarker {
  delim: string;
  type: "bold" | "italic" | "underline" | "strikethrough" | "spoiler";
  start: number; // offset in the output text
}

const PAIR_DELIMS: { delim: string; type: OpenMarker["type"] }[] = [
  { delim: "**", type: "bold" },
  { delim: "__", type: "underline" },
  { delim: "~~", type: "strikethrough" },
  { delim: "||", type: "spoiler" },
  { delim: "*", type: "italic" },
  { delim: "_", type: "italic" },
];

export interface ParsedText {
  text: string;
  entities: MessageEntity[];
}

export function parseMarkdown(input: string): ParsedText {
  let out = "";
  const entities: MessageEntity[] = [];
  const stack: OpenMarker[] = [];
  let i = 0;

  const matchDelim = (at: number): { delim: string; type: OpenMarker["type"] } | null => {
    for (const d of PAIR_DELIMS) {
      if (input.startsWith(d.delim, at)) return d;
    }
    return null;
  };

  while (i < input.length) {
    const ch = input[i]!;

    // Fenced code block ```lang\n ... ```
    if (input.startsWith("```", i)) {
      const close = input.indexOf("```", i + 3);
      if (close !== -1) {
        let body = input.slice(i + 3, close);
        let language: string | undefined;
        const nl = body.indexOf("\n");
        if (nl !== -1) {
          const firstLine = body.slice(0, nl).trim();
          if (firstLine && !/\s/.test(firstLine)) {
            language = firstLine;
            body = body.slice(nl + 1);
          }
        }
        const start = out.length;
        out += body;
        const entity: MessageEntity = { type: "pre", offset: start, length: out.length - start };
        if (language) (entity as { language?: string }).language = language;
        entities.push(entity);
        i = close + 3;
        continue;
      }
    }

    // Inline code `...` (literal, no nesting)
    if (ch === "`") {
      const close = input.indexOf("`", i + 1);
      if (close !== -1) {
        const body = input.slice(i + 1, close);
        const start = out.length;
        out += body;
        entities.push({ type: "code", offset: start, length: out.length - start });
        i = close + 1;
        continue;
      }
    }

    // Link [text](url)
    if (ch === "[") {
      const closeBracket = input.indexOf("]", i + 1);
      if (closeBracket !== -1 && input[closeBracket + 1] === "(") {
        const closeParen = input.indexOf(")", closeBracket + 2);
        if (closeParen !== -1) {
          const label = input.slice(i + 1, closeBracket);
          const url = input.slice(closeBracket + 2, closeParen);
          const start = out.length;
          out += label;
          entities.push({ type: "text_link", offset: start, length: out.length - start, url });
          i = closeParen + 1;
          continue;
        }
      }
    }

    // Paired formatting delimiters
    const d = matchDelim(i);
    if (d) {
      const top = stack[stack.length - 1];
      if (top && top.delim === d.delim) {
        stack.pop();
        const length = out.length - top.start;
        if (length > 0) entities.push({ type: top.type, offset: top.start, length });
      } else {
        stack.push({ delim: d.delim, type: d.type, start: out.length });
      }
      i += d.delim.length;
      continue;
    }

    out += ch;
    i += 1;
  }

  // Sort entities by offset for deterministic rendering.
  entities.sort((a, b) => a.offset - b.offset || b.length - a.length);
  return { text: out, entities };
}
