/**
 * Inline SVG glyphs as data URIs (Satori renders them via <img src>).
 * Kept as data URIs so rendering stays offline (no network fetch).
 */

const toDataUri = (svg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

/** White document glyph for the file-message icon (drawn on the accent circle). */
export function fileGlyphDataUri(): string {
  const svg = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M11 13.5H5C4.17157 13.5 3.5 12.8284 3.5 12L3.5 4C3.5 3.17157 4.17157 2.5 5 2.5L7 2.5V5C7 6.65685 8.34315 8 10 8H12.5V12C12.5 12.8284 11.8284 13.5 11 13.5ZM12.3033 6.5C12.2375 6.38462 12.1562 6.27752 12.0607 6.18198L8.81802 2.93934C8.72248 2.8438 8.61538 2.76248 8.5 2.69674V5C8.5 5.82843 9.17157 6.5 10 6.5H12.3033ZM13.1213 5.12132C13.6839 5.68393 14 6.44699 14 7.24264L14 12C14 13.6569 12.6569 15 11 15H5C3.34315 15 2 13.6569 2 12V4C2 2.34315 3.34315 1 5 1H7.75736C8.55301 1 9.31607 1.31607 9.87868 1.87868L13.1213 5.12132Z" fill="white"/>
    </svg>`;
  return toDataUri(svg);
}

/** White play triangle for the voice-message button. */
export function playGlyphDataUri(): string {
  const svg = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.6421 6.2851C15.9363 7.06201 15.9364 8.93798 14.6421 9.71477L5.52873 15.1825C4.19583 15.9819 2.50067 15.0219 2.50039 13.4677L2.50039 2.53218C2.5004 0.977658 4.1957 0.0176794 5.52873 0.817344L14.6421 6.2851Z" fill="white"/>
    </svg>
`;
  return toDataUri(svg);
}

/** White lock glyph for paid media overlays. */
export function lockGlyphDataUri(): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">` +
    `<path d="M5 7V5.8C5 3.55 6.8 1.75 9 1.75s4 1.8 4 4.05V7h.25C14.22 7 15 7.78 15 8.75v5.5c0 .97-.78 1.75-1.75 1.75h-8.5C3.78 16 3 15.22 3 14.25v-5.5C3 7.78 3.78 7 4.75 7H5Zm1.7 0h4.6V5.8c0-1.3-1.03-2.35-2.3-2.35S6.7 4.5 6.7 5.8V7Zm1.45 3.65v2.05h1.7v-2.05c.45-.26.75-.74.75-1.3 0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5c0 .56.3 1.04.55 1.3Z" fill="white"/>` +
    `</svg>`;
  return toDataUri(svg);
}

/** Telegram Stars-like glyph for paid media prices. */
export function starGlyphDataUri(color = "#f7c948"): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">` +
    `<path d="M9 1.25 11.15 6.1l5.25.48-3.95 3.45 1.16 5.17L9 12.54 4.39 15.2l1.16-5.17L1.6 6.58l5.25-.48L9 1.25Z" fill="${color}"/>` +
    `<path d="M9 4.2 10.2 7l3 .28-2.25 1.95.66 2.95L9 10.66l-2.61 1.52.66-2.95L4.8 7.28 7.8 7 9 4.2Z" fill="rgba(255,255,255,0.35)"/>` +
    `</svg>`;
  return toDataUri(svg);
}

/**
 * Incoming-style bubble tail (bottom-left), filled with the bubble color.
 * Shape mirrors Telegram's: the bubble's bottom-left corner flows down into a
 * small hook that curls back toward the bubble.
 */
export function tailDataUri(color: string): string {
  // Telegram-style incoming tail. Right edge (x=12) is flush against the
  // bubble's left edge (which must have a square bottom-left corner); the body
  // curves out and down to a tip, then the underside curls back to the bubble.
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="18" viewBox="0 0 12 18">` +
    `<path d="M12 18C12 18 12 9 12 6C12 9 10.5 14 7 16.5C5.5 17.6 3.8 18 2 18C5 18 9 18 12 18Z" fill="${color}"/>` +
    `</svg>`;
  return toDataUri(svg);
}

/** Quotation-mark glyph for the top-right of a blockquote. */
export function quoteGlyphDataUri(color: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="9" viewBox="0 0 11 9">` +
    `<path d="M0 9V5.2C0 2.3 1.4 0.5 4 0v1.6C2.6 2 2 2.9 2 4.2h2V9zm6 0V5.2C6 2.3 7.4 0.5 10 0v1.6C8.6 2 8 2.9 8 4.2h2V9z" fill="${color}"/>` +
    `</svg>`;
  return toDataUri(svg);
}

/** Up-right arrow for inline buttons that open something (url / web_app / etc.). */
export function buttonArrowDataUri(color: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">` +
    `<path d="M3.5 2.5h6v6M9.5 2.5L2.5 9.5" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</svg>`;
  return toDataUri(svg);
}

/** Forward (curved arrow) glyph for the "forwarded from" header. */
export function forwardGlyphDataUri(color: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14">` +
    `<path d="M8 1L14 6L8 11V8C5 8 3 9 2 12C2 7 4 5 8 5Z" fill="${color}"/>` +
    `</svg>`;
  return toDataUri(svg);
}
