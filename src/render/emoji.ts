import type { EmojiBrand } from "../types/index.js";
import type { SatoriOptions } from "satori";

type SatoriAssetLoader = NonNullable<SatoriOptions["loadAdditionalAsset"]>;

type EmojiProvider = "twemoji" | "openmoji" | "blobmoji" | "noto";

const emojiCache = new Map<string, string>();

function providerForBrand(brand: EmojiBrand | undefined): EmojiProvider {
  switch (brand) {
    case "google":
    case "noto":
      return "noto";
    case "blob":
      return "blobmoji";
    case "openmoji":
      return "openmoji";
    case "apple":
    case "telegram":
    case "twitter":
    default:
      return "twemoji";
  }
}

function codePointHex(segment: string) {
  return Array.from(segment)
    .map((char) => char.codePointAt(0))
    .filter((code): code is number => Boolean(code))
    .filter((code) => code !== 0xfe0f)
    .map((code) => code.toString(16))
    .join("-");
}

function emojiUrl(provider: EmojiProvider, code: string) {
  switch (provider) {
    case "openmoji":
      return `https://cdn.jsdelivr.net/npm/@svgmoji/openmoji@2.0.0/svg/${code.toUpperCase()}.svg`;
    case "blobmoji":
      return `https://cdn.jsdelivr.net/gh/svgmoji/svgmoji/packages/svgmoji__blob/svg/${code.toUpperCase()}.svg`;
    case "noto":
      return `https://cdn.jsdelivr.net/gh/svgmoji/svgmoji/packages/svgmoji__noto/svg/${code.toUpperCase()}.svg`;
    case "twemoji":
    default:
      return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code.toLowerCase()}.svg`;
  }
}

// In-flight promises keyed by `${provider}:${code}` - so concurrent Satori
// calls for the same emoji share one fetch and never write stale empty cache.
const inflight = new Map<string, Promise<string>>();

function fetchEmojiDataUri(provider: EmojiProvider, segment: string): Promise<string> {
  const code = codePointHex(segment);
  if (!code) return Promise.resolve("");

  const key = `${provider}:${code}`;
  const cached = emojiCache.get(key);
  if (cached !== undefined) return Promise.resolve(cached);

  const pending = inflight.get(key);
  if (pending) return pending;

  const promise = (async () => {
    try {
      const res = await fetch(emojiUrl(provider, code));
      if (!res.ok) {
        emojiCache.set(key, "");
        return "";
      }
      const svg = await res.text();
      // Use utf8 dataURI not base64 - resvg/Satori embed it more reliably.
      const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
      emojiCache.set(key, dataUri);
      return dataUri;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, promise);
  return promise;
}

export function createEmojiAssetLoader(brand?: EmojiBrand): SatoriAssetLoader {
  const provider = providerForBrand(brand);
  return async (languageCode, segment) => {
    if (languageCode !== "emoji") return [];
    return fetchEmojiDataUri(provider, segment);
  };
}

/**
 * Pre-fetch every emoji in a text into the cache so Satori's loader can
 * return a data URI synchronously (no async race). Call before satori().
 */
export async function preloadEmojis(text: string, brand?: EmojiBrand): Promise<void> {
  const provider = providerForBrand(brand);
  // Extract emoji-looking codepoints (rough but good enough for preload).
  const segments = Array.from(text);
  const uniq = new Set<string>();
  for (const ch of segments) {
    const cp = ch.codePointAt(0);
    if (cp && cp > 0x1000) uniq.add(ch);
  }
  await Promise.all(Array.from(uniq, (seg) => fetchEmojiDataUri(provider, seg).catch(() => "")));
}

export const TELEGRAM_TT_FONT_FAMILY =
  'Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif';
