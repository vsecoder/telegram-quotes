/**
 * Express application factory. Wires middleware, routes and Swagger docs.
 * Kept separate from the server bootstrap (index.ts) for testability.
 */

import express, { type Application, type Request, type Response } from "express";
import swaggerUi from "swagger-ui-express";
import { openapiDocument } from "./openapi.js";
import { renderRouter } from "./routes/render.js";

export const VERSION = "0.1.0";

export function createApp(): Application {
  const app = express();

  app.use(express.json({ limit: "5mb" }));

  // System
  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", version: VERSION });
  });

  // Raw OpenAPI document
  app.get("/openapi.json", (_req: Request, res: Response) => {
    res.json(openapiDocument);
  });

  // Interactive API docs
  app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(openapiDocument, {
      customSiteTitle: "Telegram Quotes API",
    })
  );

  // API routes
  app.use("/", renderRouter);

  // 404 fallback
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Not found" });
  });

  return app;
}
