/**
 * Vercel serverless function entry. Vercel turns this file into a Node
 * function and routes traffic through it (see vercel.json rewrites). Express
 * apps are themselves `(req, res) => void`, so we can export it directly.
 */

import { createApp } from "../src/app.js";

const app = createApp();
export default app;
