/**
 * POST /render - turn a QuoteRequest into an image.
 *
 * Validates the body, then renders via Satori + resvg. PNG and SVG are
 * supported; "webp" currently falls back to PNG until a webp encoder is wired.
 */

import { Router, type Request, type Response } from "express";
import type { QuoteRequest } from "../types/index.js";
import { validateQuoteRequest } from "../validate.js";
import { renderRequestPng as renderQuotePng, renderRequestSvg as renderQuoteSvg } from "../components/renderRequest.js";
import { hydrateTelegramProfiles } from "../telegramProfile.js";

export const renderRouter = Router();

renderRouter.post("/render", async (req: Request, res: Response) => {
  try {
    const body = await hydrateTelegramProfiles(req.body as QuoteRequest);
    const { ok, errors } = validateQuoteRequest(body);
    if (!ok) {
      return res.status(400).json({ error: "Invalid request body", details: errors });
    }

    const format = body.format ?? "png";

    if (format === "svg") {
      const svg = await renderQuoteSvg(body);
      res.setHeader("Content-Type", "image/svg+xml");
      return res.send(svg);
    }

    const png = await renderQuotePng(body);
    res.setHeader("Content-Type", "image/png");
    return res.send(png);
  } catch (err) {
    return res.status(500).json({
      error: "Render failure",
      details: [err instanceof Error ? err.message : String(err)],
    });
  }
});
