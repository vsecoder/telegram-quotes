/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { formatDuration, normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import type { AnimationMedia, PhotoMedia, VideoMedia } from "../../types/index.js";

const GAP = 2;
const ALBUM_MIN_W = 220;
const ALBUM_FULL_W = 384;
const ALBUM_MAX_H = 384;
const ALBUM_COMPLEX_MAX_H = 480;
const SINGLE_MAX_W = 288;
const SINGLE_MAX_H = 384;

type AlbumItem = PhotoMedia | VideoMedia | AnimationMedia;

const urlOf = (item: AlbumItem): string => {
  if (item.type === "photo") return normalizeImageSrc(item.sizes?.[0]?.url);
  return normalizeImageSrc(item.thumbnail?.url ?? item.file.url);
};

function mediaBadge(item: AlbumItem): { text: string; play?: boolean } | undefined {
  if (item.type === "animation") return { text: "GIF" };
  if (item.type === "video" && item.durationSec != null) return { text: formatDuration(item.durationSec), play: true };
  return undefined;
}

function fitSingle(width: number | undefined, height: number | undefined): { width: number; height: number } {
  if (!width || !height) return { width: ALBUM_MIN_W, height: ALBUM_MIN_W };
  const scale = Math.min(SINGLE_MAX_W / width, SINGLE_MAX_H / height, 1.5);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface AlbumLayout {
  rects: Rect[];
  width: number;
  height: number;
}

function ImgCell({ item, rect }: { item?: AlbumItem | undefined; rect: Rect }) {
  const badge = item ? mediaBadge(item) : undefined;
  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        display: "flex",
        overflow: "hidden",
        backgroundColor: "#243240",
      }}
    >
      {item && (
        <img
          src={urlOf(item)}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
      {badge && (
        <div style={{ position: "absolute", left: 5, bottom: 5, display: "flex" }}>
          <MediaPill text={badge.text} {...(badge.play ? { play: true } : {})} />
        </div>
      )}
    </div>
  );
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function ratiosOf(items: AlbumItem[]) {
  return items.map((item) => {
    if (!item.width || !item.height) return 1;
    return item.width / item.height;
  });
}

function proportionsOf(ratios: number[]) {
  return ratios.map((ratio) => (ratio > 1.2 ? "w" : ratio < 0.8 ? "n" : "q")).join("");
}

function averageRatio(ratios: number[]) {
  return ratios.reduce((sum, ratio) => sum + ratio, 1) / ratios.length;
}

function cropRatios(ratios: number[], avg: number) {
  return ratios.map((ratio) => (avg > 1.1 ? clamp(ratio, 1, 2.75) : clamp(ratio, 0.6667, 1)));
}

function layoutTwo(ratios: number[], proportions: string, avg: number): Rect[] {
  const maxWidth = ALBUM_FULL_W;
  const maxHeight = ALBUM_MAX_H;

  if (proportions === "ww" && avg > 1.4 && Math.abs(ratios[1]! - ratios[0]!) < 0.2) {
    const height = Math.round(Math.min(maxWidth / ratios[0]!, maxWidth / ratios[1]!, (maxHeight - GAP) / 2));
    return [
      { x: 0, y: 0, width: maxWidth, height },
      { x: 0, y: height + GAP, width: maxWidth, height },
    ];
  }

  if (proportions === "ww" || proportions === "qq") {
    const width = (maxWidth - GAP) / 2;
    const height = Math.round(Math.min(width / ratios[0]!, width / ratios[1]!, maxHeight));
    return [
      { x: 0, y: 0, width, height },
      { x: width + GAP, y: 0, width: maxWidth - width - GAP, height },
    ];
  }

  const minWidth = 100;
  const minimalWidth = Math.round(1.5 * minWidth);
  const secondWidth = Math.min(
    Math.round(Math.max(0.4 * (maxWidth - GAP), (maxWidth - GAP) / ratios[0]! / (1 / ratios[0]! + 1 / ratios[1]!))),
    maxWidth - GAP - minimalWidth
  );
  const firstWidth = maxWidth - secondWidth - GAP;
  const height = Math.min(maxHeight, Math.round(Math.min(firstWidth / ratios[0]!, secondWidth / ratios[1]!)));
  return [
    { x: 0, y: 0, width: firstWidth, height },
    { x: firstWidth + GAP, y: 0, width: secondWidth, height },
  ];
}

function layoutThree(ratios: number[], proportions: string): Rect[] {
  const maxWidth = ALBUM_FULL_W;
  const maxHeight = ALBUM_MAX_H;
  const minWidth = 100;

  if (proportions[0] === "n") {
    const firstHeight = maxHeight;
    const thirdHeight = Math.round(Math.min((maxHeight - GAP) / 2, (ratios[1]! * (maxWidth - GAP)) / (ratios[2]! + ratios[1]!)));
    const secondHeight = firstHeight - thirdHeight - GAP;
    const rightWidth = Math.max(minWidth, Math.round(Math.min((maxWidth - GAP) / 2, thirdHeight * ratios[2]!, secondHeight * ratios[1]!)));
    const leftWidth = Math.min(Math.round(firstHeight * ratios[0]!), maxWidth - GAP - rightWidth);
    return [
      { x: 0, y: 0, width: leftWidth, height: firstHeight },
      { x: leftWidth + GAP, y: 0, width: rightWidth, height: secondHeight },
      { x: leftWidth + GAP, y: secondHeight + GAP, width: rightWidth, height: thirdHeight },
    ];
  }

  const firstWidth = maxWidth;
  const firstHeight = Math.round(Math.min(firstWidth / ratios[0]!, 0.66 * (maxHeight - GAP)));
  const secondWidth = (maxWidth - GAP) / 2;
  const secondHeight = Math.min(maxHeight - firstHeight - GAP, Math.round(Math.min(secondWidth / ratios[1]!, secondWidth / ratios[2]!)));
  return [
    { x: 0, y: 0, width: firstWidth, height: firstHeight },
    { x: 0, y: firstHeight + GAP, width: secondWidth, height: secondHeight },
    { x: secondWidth + GAP, y: firstHeight + GAP, width: maxWidth - secondWidth - GAP, height: secondHeight },
  ];
}

function layoutFour(ratios: number[], proportions: string): Rect[] {
  const maxWidth = ALBUM_FULL_W;
  const maxHeight = ALBUM_MAX_H;
  const minWidth = 100;

  if (proportions[0] === "w") {
    const h0 = Math.round(Math.min(maxWidth / ratios[0]!, 0.66 * (maxHeight - GAP)));
    const h = Math.round((maxWidth - 2 * GAP) / (ratios[1]! + ratios[2]! + ratios[3]!));
    const w0 = Math.max(minWidth, Math.round(Math.min(0.4 * (maxWidth - 2 * GAP), h * ratios[1]!)));
    const w2 = Math.round(Math.max(minWidth, 0.33 * (maxWidth - 2 * GAP), h * ratios[3]!));
    const w1 = maxWidth - w0 - w2 - 2 * GAP;
    const h1 = Math.min(maxHeight - h0 - GAP, h);
    return [
      { x: 0, y: 0, width: maxWidth, height: h0 },
      { x: 0, y: h0 + GAP, width: w0, height: h1 },
      { x: w0 + GAP, y: h0 + GAP, width: w1, height: h1 },
      { x: w0 + GAP + w1 + GAP, y: h0 + GAP, width: w2, height: h1 },
    ];
  }

  const h = maxHeight;
  const w0 = Math.round(Math.min(h * ratios[0]!, 0.6 * (maxWidth - GAP)));
  const w = Math.round((maxHeight - 2 * GAP) / (1 / ratios[1]! + 1 / ratios[2]! + 1 / ratios[3]!));
  const h0 = Math.round(w / ratios[1]!);
  const h1 = Math.round(w / ratios[2]!);
  const h2 = h - h0 - h1 - 2 * GAP;
  const w1 = Math.max(minWidth, Math.min(maxWidth - w0 - GAP, w));
  return [
    { x: 0, y: 0, width: w0, height: h },
    { x: w0 + GAP, y: 0, width: w1, height: h0 },
    { x: w0 + GAP, y: h0 + GAP, width: w1, height: h1 },
    { x: w0 + GAP, y: h0 + h1 + 2 * GAP, width: w1, height: h2 },
  ];
}

function layoutComplex(originalRatios: number[], avg: number): Rect[] {
  const maxWidth = ALBUM_FULL_W;
  const maxHeight = ALBUM_COMPLEX_MAX_H;
  const minWidth = 100;
  const ratios = cropRatios(originalRatios, avg);
  const count = ratios.length;
  const attempts: { lineCounts: number[]; heights: number[] }[] = [];

  const multiHeight = (offset: number, attemptCount: number) => {
    const sum = ratios.slice(offset, offset + attemptCount).reduce((acc, ratio) => acc + ratio, 0);
    return (maxWidth - (attemptCount - 1) * GAP) / sum;
  };

  const pushAttempt = (lineCounts: number[]) => {
    const heights: number[] = [];
    let offset = 0;
    lineCounts.forEach((lineCount) => {
      heights.push(multiHeight(offset, lineCount));
      offset += lineCount;
    });
    attempts.push({ lineCounts, heights });
  };

  for (let first = 1; first !== count; first++) {
    const second = count - first;
    if (first <= 3 && second <= 3) pushAttempt([first, second]);
  }

  for (let first = 1; first !== count - 1; first++) {
    for (let second = 1; second !== count - first; second++) {
      const third = count - first - second;
      if (first <= 3 && second <= (avg < 0.85 ? 4 : 3) && third <= 3) pushAttempt([first, second, third]);
    }
  }

  for (let first = 1; first !== count - 1; first++) {
    for (let second = 1; second !== count - first; second++) {
      for (let third = 1; third !== count - first - second; third++) {
        const fourth = count - first - second - third;
        if (first <= 3 && second <= 3 && third <= 3 && fourth <= 4) pushAttempt([first, second, third, fourth]);
      }
    }
  }

  let optimal = attempts[0]!;
  let optimalDiff = Number.POSITIVE_INFINITY;
  attempts.forEach((attempt) => {
    const totalHeight = attempt.heights.reduce((sum, height) => sum + height, 0) + GAP * (attempt.heights.length - 1);
    const minLineHeight = Math.min(...attempt.heights);
    const bad1 = minLineHeight < minWidth ? 1.5 : 1;
    const bad2 = attempt.lineCounts.some((lineCount, i) => i > 0 && attempt.lineCounts[i - 1]! > lineCount) ? 1.5 : 1;
    const diff = Math.abs(totalHeight - maxHeight) * bad1 * bad2;
    if (diff < optimalDiff) {
      optimal = attempt;
      optimalDiff = diff;
    }
  });

  const rects: Rect[] = [];
  let index = 0;
  let y = 0;
  optimal.lineCounts.forEach((colCount, row) => {
    const lineHeight = optimal.heights[row]!;
    const height = Math.round(lineHeight);
    let x = 0;
    for (let col = 0; col !== colCount; col++) {
      const ratio = ratios[index]!;
      const width = col === colCount - 1 ? maxWidth - x : Math.round(ratio * lineHeight);
      rects[index] = { x, y, width, height };
      x += width + GAP;
      index++;
    }
    y += height + GAP;
  });
  return rects;
}

function layoutAlbum(items: AlbumItem[]): AlbumLayout {
  const ratios = ratiosOf(items);
  const proportions = proportionsOf(ratios);
  const avg = averageRatio(ratios);
  const forceComplex = ratios.some((ratio) => ratio > 2);
  const rects =
    items.length >= 5 || forceComplex
      ? layoutComplex(ratios, avg)
      : items.length === 2
        ? layoutTwo(ratios, proportions, avg)
        : items.length === 3
          ? layoutThree(ratios, proportions)
          : layoutFour(ratios, proportions);
  const width = Math.max(...rects.map((rect) => rect.x + rect.width));
  const height = Math.max(...rects.map((rect) => rect.y + rect.height));
  return { rects, width, height };
}

function albumGrid(items: AlbumItem[]) {
  const count = items.length;

  if (count === 1) {
    const size = fitSingle(items[0]?.width, items[0]?.height);
    return (
      <div style={{ width: size.width, height: size.height, display: "flex", overflow: "hidden", backgroundColor: "#243240" }}>
        {items[0] && (
          <img
            src={urlOf(items[0])}
            width={size.width}
            height={size.height}
            style={{ width: size.width, height: size.height, objectFit: "cover" }}
          />
        )}
      </div>
    );
  }

  const layout = layoutAlbum(items);
  return (
    <div style={{ position: "relative", display: "flex", width: layout.width, height: layout.height }}>
      {items.map((item, index) => (
        <ImgCell key={index} item={item} rect={layout.rects[index]!} />
      ))}
    </div>
  );
}

export function PhotoAlbum({
  items,
  time,
  overlay,
  flushTop,
  flushBottom,
  bleed = true,
}: {
  items: AlbumItem[];
  time?: string | undefined;
  overlay: boolean;
  flushTop: boolean;
  flushBottom: boolean;
  bleed?: boolean | undefined;
}) {
  const single = items.length === 1;
  const showOverlay = overlay && time;
  const topRadius = flushTop ? 0 : 10;
  const bottomRadius = flushBottom ? 0 : 10;

  const rootStyle: React.CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: single ? "auto" : ALBUM_FULL_W,
    marginLeft: bleed ? -8 : 0,
    marginRight: bleed ? -8 : 0,
    marginTop: bleed && flushTop ? -5 : 0,
    marginBottom: bleed && flushBottom ? -6 : 0,
    overflow: "hidden",
    borderTopLeftRadius: topRadius,
    borderTopRightRadius: topRadius,
    borderBottomLeftRadius: bottomRadius,
    borderBottomRightRadius: bottomRadius,
  };

  if (!single) rootStyle.minWidth = ALBUM_MIN_W;

  return (
    <div style={rootStyle}>
      {albumGrid(items)}
      {showOverlay && (
        <div style={{ position: "absolute", right: 6, bottom: 6, display: "flex" }}>
          <MediaPill text={time} />
        </div>
      )}
    </div>
  );
}
