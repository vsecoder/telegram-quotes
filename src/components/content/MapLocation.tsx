/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { LocationMedia, VenueMedia } from "../../types/index.js";

const MAP_WIDTH = 288;
const MAP_HEIGHT = 196;

function coordLabel(media: LocationMedia | VenueMedia) {
  return `${media.latitude.toFixed(5)}, ${media.longitude.toFixed(5)}`;
}

function liveLabel(seconds: number | undefined) {
  if (!seconds) return undefined;
  const minutes = Math.max(1, Math.round(seconds / 60));
  return `${minutes} min`;
}

export function MapLocation({
  media,
  tokens,
  time,
}: {
  media: LocationMedia | VenueMedia;
  tokens: TgTokens;
  time?: string | undefined;
}) {
  const preview = media.preview?.url ? normalizeImageSrc(media.preview.url) : undefined;
  const isVenue = media.type === "venue";
  const live = media.type === "location" ? liveLabel(media.livePeriodSec) : undefined;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: MAP_WIDTH, gap: 7 }}>
      <div
        style={{
          position: "relative",
          width: MAP_WIDTH,
          height: MAP_HEIGHT,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: "#233142",
          display: "flex",
        }}
      >
        {preview ? (
          <img src={preview} width={MAP_WIDTH} height={MAP_HEIGHT} style={{ width: MAP_WIDTH, height: MAP_HEIGHT, objectFit: "cover" }} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
            <div style={{ display: "flex", flexGrow: 1 }}>
              <div style={{ flexGrow: 1, backgroundColor: "#2b4154" }} />
              <div style={{ width: 3, backgroundColor: "#6b8ca5" }} />
              <div style={{ flexGrow: 1, backgroundColor: "#324a3e" }} />
            </div>
            <div style={{ height: 3, backgroundColor: "#6b8ca5" }} />
            <div style={{ display: "flex", flexGrow: 1 }}>
              <div style={{ flexGrow: 1, backgroundColor: "#28384b" }} />
              <div style={{ width: 3, backgroundColor: "#6b8ca5" }} />
              <div style={{ flexGrow: 1, backgroundColor: "#3a4f43" }} />
            </div>
          </div>
        )}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 18,
            height: 18,
            marginLeft: -9,
            marginTop: -9,
            borderRadius: 9,
            backgroundColor: "#e53935",
            border: "3px solid #fff",
          }}
        />
        {live && (
          <div style={{ position: "absolute", left: 8, bottom: 8, display: "flex" }}>
            <MediaPill text={live} dot />
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flexGrow: 1 }}>
          <div
            style={{
              fontSize: 15,
              lineHeight: "19px",
              fontWeight: 500,
              color: isVenue ? tokens.text : tokens.accent,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {isVenue ? media.title : live ? "Live Location" : "Location"}
          </div>
          <div
            style={{
              fontSize: 13,
              lineHeight: "17px",
              color: tokens.meta,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {isVenue ? media.address : coordLabel(media)}
          </div>
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
