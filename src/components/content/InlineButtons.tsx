/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { buttonArrowDataUri } from "../../render/icons.js";
import type { InlineButton, InlineKeyboard } from "../../types/index.js";
import type { TgTokens } from "../theme.js";

const FONT_FAMILY = 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';
const MAX_WIDTH = 464;
const MIN_WIDTH = 220;
const CHAR_W = 7.4;
const BUTTON_H_PAD = 16;
const BUTTON_ICON_SPACE = 21;
const BUTTON_CORNER_SPACE = 24;
const OPENS = new Set<InlineButton["type"]>([
  "url",
  "web_app",
  "webView",
  "simpleWebView",
  "switch_inline",
  "switch_inline_current",
  "switchBotInline",
  "login",
  "urlAuth",
]);

function svgIcon(path: string, color = "rgba(255,255,255,0.72)") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">${path.replaceAll("currentColor", color)}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function webAppIcon() {
  return svgIcon(
    `<rect x="2" y="2" width="10" height="10" rx="2.2" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 5.2h9M5.2 2.5c1 1.25 1.45 2.75 1.45 4.5S6.2 10.25 5.2 11.5M8.8 2.5C7.8 3.75 7.35 5.25 7.35 7s.45 3.25 1.45 4.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`
  );
}

function shareIcon() {
  return svgIcon(
    `<path d="M8 2.2 12 5.8 8 9.4V7.2C5.6 7.2 4 8 3 10.8c0-4.4 1.8-6.1 5-6.1V2.2Z" fill="currentColor"/>`
  );
}

function cardIcon() {
  return svgIcon(
    `<rect x="1.8" y="3" width="10.4" height="8" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M2.4 5.6h9.2M4 8.6h2.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`
  );
}

function copyIcon() {
  return svgIcon(
    `<rect x="4.2" y="3" width="6.8" height="8" rx="1.4" stroke="currentColor" stroke-width="1.3"/><path d="M3 9.2H2.8C1.8 9.2 1.2 8.6 1.2 7.6V2.8C1.2 1.8 1.8 1.2 2.8 1.2h4.8c1 0 1.6.6 1.6 1.6V3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`
  );
}

function checkIcon() {
  return svgIcon(`<path d="M2 7.1 5.3 10.2 12 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`);
}

function closeIcon() {
  return svgIcon(`<path d="M3.2 3.2 10.8 10.8M10.8 3.2 3.2 10.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`);
}

function editIcon() {
  return svgIcon(`<path d="M8.8 2.2 11.8 5.2 5.1 11.9 2 12.5l.6-3.1 6.2-7.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`);
}

function cornerIcon(button: InlineButton) {
  if (button.type === "web_app" || button.type === "webView" || button.type === "simpleWebView") return webAppIcon();
  if (button.type === "switch_inline" || button.type === "switch_inline_current" || button.type === "switchBotInline") return shareIcon();
  if (button.type && OPENS.has(button.type)) return buttonArrowDataUri("rgba(255,255,255,0.72)");
  return undefined;
}

function leftIcon(button: InlineButton) {
  if (button.style?.iconUrl) return button.style.iconUrl;
  if (button.type === "pay" || button.type === "buy" || button.type === "receipt") return cardIcon();
  if (button.type === "copy") return copyIcon();
  if (button.type === "suggestedMessage") {
    if (button.buttonType === "suggestChanges") return editIcon();
    if (button.buttonType === "approve") return checkIcon();
    if (button.buttonType === "decline") return closeIcon();
  }
  if (button.type === "giftOffer" || button.type === "noForwardsRequest") {
    if (button.buttonType === "accept") return checkIcon();
    if (button.buttonType === "reject") return closeIcon();
  }
  return undefined;
}

function buttonBg(tokens: TgTokens) {
  return tokens.text === "#000000" ? "rgba(0,0,0,0.08)" : "rgba(64,75,88,0.86)";
}

function tint(button: InlineButton, tokens: TgTokens) {
  if (button.style?.type === "primary") return "rgba(51, 144, 236, 0.34)";
  if (button.style?.type === "success") return "rgba(82, 196, 26, 0.34)";
  if (button.style?.type === "destructive") return "rgba(239, 68, 68, 0.34)";
  if (button.type === "pay" || button.type === "buy") return "rgba(82, 196, 26, 0.22)";
  if (button.type && OPENS.has(button.type)) return "rgba(255,255,255,0.05)";
  if (button.type === "callback") return "rgba(255,255,255,0.04)";
  return "transparent";
}

function truncateLabel(label: string, maxWidth: number) {
  const maxChars = Math.max(1, Math.floor(maxWidth / CHAR_W));
  if (label.length <= maxChars) return label;
  if (maxChars <= 1) return "…";
  return `${label.slice(0, maxChars - 1)}…`;
}

function truncateButtonLabel(label: string, maxWidth: number) {
  const maxChars = Math.max(1, Math.floor(maxWidth / CHAR_W));
  if (label.length <= maxChars) return label;
  if (maxChars <= 3) return "...";
  return `${label.slice(0, maxChars - 3)}...`;
}

function InlineButtonView({
  button,
  tokens,
  rowWidth,
  rowCount,
}: {
  button: InlineButton;
  tokens: TgTokens;
  rowWidth: number;
  rowCount: number;
}) {
  const corner = cornerIcon(button);
  const left = leftIcon(button);
  const overlay = tint(button, tokens);
  const sidePad = corner ? BUTTON_CORNER_SPACE : 8;
  const cellWidth = Math.floor((rowWidth - Math.max(0, rowCount - 1) * 4) / rowCount);
  const iconSpace = left ? BUTTON_ICON_SPACE : 0;
  const textMaxWidth = Math.max(10, cellWidth - sidePad * 2 - iconSpace);
  const label = truncateButtonLabel(button.text, textMaxWidth);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexGrow: 0,
        flexShrink: 0,
        width: cellWidth,
        minWidth: 0,
        height: 34,
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 0,
        paddingRight: 0,
        borderRadius: 6,
        backgroundColor: buttonBg(tokens),
        marginLeft: 0,
        marginRight: 0,
        marginTop: 2,
        marginBottom: 2,
        overflow: "hidden",
      }}
    >
      {overlay !== "transparent" && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            backgroundColor: overlay,
            opacity: 0.75,
          }}
        />
      )}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: 0,
          width: cellWidth - sidePad * 2,
          fontFamily: FONT_FAMILY,
          fontWeight: 500,
          fontSize: 13,
          lineHeight: "17px",
          color: tokens.text === "#000000" ? tokens.accent : "#ffffff",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        {left && <img src={left} width={16} height={16} style={{ width: 16, height: 16, marginRight: 5 }} />}
        <div
          style={{
            display: "flex",
            minWidth: 0,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      </div>
      {corner && (
        <img
          src={corner}
          width={12}
          height={12}
          style={{ position: "absolute", top: 3, right: 3, width: 12, height: 12 }}
        />
      )}
    </div>
  );
}

export function InlineButtons({
  keyboard,
  tokens,
  minWidth = MIN_WIDTH,
}: {
  keyboard: InlineKeyboard;
  tokens: TgTokens;
  minWidth?: number | undefined;
}) {
  const width = Math.min(
    MAX_WIDTH,
    Math.max(
      minWidth,
      MIN_WIDTH,
      ...keyboard.map((row) => {
        const textWidth = row.reduce((sum, button) => {
          const iconSpace = leftIcon(button) ? BUTTON_ICON_SPACE : 0;
          const cornerSpace = cornerIcon(button) ? BUTTON_CORNER_SPACE * 2 : BUTTON_H_PAD;
          return sum + Math.min(220, Math.max(74, button.text.length * CHAR_W + iconSpace + cornerSpace));
        }, 0);
        return textWidth + Math.max(0, row.length - 1) * 4;
      })
    )
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width,
        maxWidth: MAX_WIDTH,
        marginTop: 2,
      }}
    >
      {keyboard.map((row, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "flex",
            width: "100%",
            gap: 4,
            marginTop: rowIndex === 0 ? 2 : 0,
            marginBottom: rowIndex === keyboard.length - 1 ? -2 : 0,
          }}
        >
          {row.map((button, buttonIndex) => (
            <InlineButtonView key={buttonIndex} button={button} tokens={tokens} rowWidth={width} rowCount={row.length} />
          ))}
        </div>
      ))}
    </div>
  );
}
