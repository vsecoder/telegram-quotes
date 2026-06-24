import type { MessageSender, QuoteRequest } from "./types/index.js";

export interface TelegramPublicProfile {
  username: string;
  displayName?: string;
  avatarUrl?: string;
  exists: boolean;
  source: "tme_public_page";
}

function cleanUsername(username: string) {
  return username.replace(/^@/, "").trim();
}

function decodeHtml(value: string) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function getMeta(html: string, property: string) {
  const re = new RegExp(
    `<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const match = html.match(re);
  return match?.[1] ? decodeHtml(match[1]) : undefined;
}

function getClassText(html: string, className: string) {
  const re = new RegExp(
    `<[^>]+class=["'][^"']*${className}[^"']*["'][^>]*>([\\s\\S]*?)<\\/[^>]+>`,
    "i"
  );
  const match = html.match(re);
  if (!match?.[1]) return undefined;
  return decodeHtml(match[1].replace(/<[^>]+>/g, "").trim());
}

function hashUsername(username: string) {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = (hash * 31 + username.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) || 1;
}

export async function getTelegramProfileByUsername(usernameInput: string): Promise<TelegramPublicProfile> {
  const username = cleanUsername(usernameInput);
  const fallbackAvatarUrl = `https://t.me/i/userpic/320/${encodeURIComponent(username)}.jpg`;

  try {
    const pageUrl = `https://t.me/${encodeURIComponent(username)}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(pageUrl, {
      signal: controller.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        accept: "text/html",
      },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return { username, avatarUrl: fallbackAvatarUrl, exists: false, source: "tme_public_page" };
    }

    const html = await res.text();
    const displayName =
      getClassText(html, "tgme_page_title") ||
      getMeta(html, "og:title") ||
      getMeta(html, "twitter:title");

    const avatarUrl =
      getMeta(html, "og:image") ||
      getMeta(html, "twitter:image") ||
      fallbackAvatarUrl;

    const normalizedName = displayName
      ?.replace(/^Telegram:\s*/i, "")
      .replace(/^Contact\s+@[\w\d_]+$/i, "")
      .trim();

    return {
      username,
      ...(normalizedName ? { displayName: normalizedName } : {}),
      avatarUrl,
      exists: Boolean(normalizedName),
      source: "tme_public_page",
    };
  } catch {
    return { username, avatarUrl: fallbackAvatarUrl, exists: false, source: "tme_public_page" };
  }
}

async function hydrateSender(sender: MessageSender): Promise<MessageSender> {
  if (!sender.username) {
    return sender;
  }

  const username = cleanUsername(sender.username);
  const profile = await getTelegramProfileByUsername(username);
  const name = sender.name ?? profile.displayName ?? `@${username}`;
  const imageUrl = sender.photo?.image?.url ?? profile.avatarUrl;

  const newPhoto = imageUrl
    ? {
        ...sender.photo,
        image: {
          url: imageUrl,
          width: sender.photo?.image?.width ?? 320,
          height: sender.photo?.image?.height ?? 320,
        },
      }
    : sender.photo;
  return {
    ...sender,
    username,
    id: sender.id ?? hashUsername(username),
    name,
    ...(newPhoto ? { photo: newPhoto } : {}),
  };
}

export async function hydrateTelegramProfiles(req: QuoteRequest): Promise<QuoteRequest> {
  if (!req || typeof req !== "object" || !Array.isArray(req.messages)) {
    return req;
  }

  const messages = await Promise.all(
    req.messages.map(async (message) => {
      if (!message || typeof message !== "object" || !message.from || typeof message.from !== "object") {
        return message;
      }
      return {
        ...message,
        from: await hydrateSender(message.from),
      };
    })
  );

  return { ...req, messages };
}
