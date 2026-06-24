/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Canvas, canvasWidth } from "./Canvas.js";
import { renderToPng, renderToSvg } from "./satori.js";
import type { QuoteRequest } from "../types/index.js";

/** Render a QuoteRequest to a PNG buffer. */
export async function renderRequestPng(req: QuoteRequest): Promise<Buffer> {
  return renderToPng(<Canvas req={req} />, canvasWidth(req), req.scale ?? 2, req.emojiBrand);
}

/** Render a QuoteRequest to an SVG string (auto height). */
export async function renderRequestSvg(req: QuoteRequest): Promise<string> {
  return renderToSvg(<Canvas req={req} />, canvasWidth(req), req.emojiBrand);
}
