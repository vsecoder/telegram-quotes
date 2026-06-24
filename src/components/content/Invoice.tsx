/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { InvoiceMedia } from "../../types/index.js";

const INVOICE_WIDTH = 288;
const INVOICE_IMAGE_HEIGHT = 162;

export function Invoice({ media, tokens, time }: { media: InvoiceMedia; tokens: TgTokens; time?: string | undefined }) {
  const image = media.photo?.url ? normalizeImageSrc(media.photo.url) : undefined;
  const amount = media.totalAmount || media.currency;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: INVOICE_WIDTH, gap: 7 }}>
      {image && (
        <div style={{ position: "relative", width: INVOICE_WIDTH, height: INVOICE_IMAGE_HEIGHT, borderRadius: 8, overflow: "hidden", display: "flex", backgroundColor: "#243240" }}>
          <img src={image} width={INVOICE_WIDTH} height={INVOICE_IMAGE_HEIGHT} style={{ width: INVOICE_WIDTH, height: INVOICE_IMAGE_HEIGHT, objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 8, bottom: 8, display: "flex" }}>
            <MediaPill text={amount} />
          </div>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flexGrow: 1 }}>
          <div
            style={{
              color: tokens.accent,
              fontSize: 15,
              lineHeight: "19px",
              fontWeight: 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {media.title}
          </div>
          {media.description && (
            <div style={{ color: tokens.text, fontSize: 14, lineHeight: "18px", maxHeight: 36, overflow: "hidden" }}>
              {media.description}
            </div>
          )}
          {!image && <div style={{ color: tokens.meta, fontSize: 13, lineHeight: "17px" }}>{amount}</div>}
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
