# Deploy to Vercel

The app is configured to run as a single Vercel **Node** serverless function
that wraps the Express app from `src/app.ts`.

## Files involved
- `api/index.ts` — function entry. Exports the Express app as a Node handler.
- `vercel.json` — function settings (1 GB memory, 30 s timeout) and a catch-all
  rewrite so every path routes through `api/index`.
- `.vercelignore` — keeps the deploy bundle lean (no storybook, no
  `docs/img`, no `telegram-tt-master`, no dev scripts).
- `assets/fonts/**` — bundled with the function via `includeFiles` so the
  Satori font loader can read them at runtime.

## One-time setup

Install the Vercel CLI:

```bash
npm i -g vercel
```

Link the local project to a Vercel project:

```bash
vercel link
```

## Deploy

```bash
# Preview deploy:
npm run vercel:deploy -- --prebuilt=false
# or just:
vercel

# Production deploy:
npm run vercel:deploy
# = vercel --prod
```

The deployment URL exposes:
- `GET /health` — liveness probe
- `GET /docs` — Swagger UI
- `GET /openapi.json` — raw OpenAPI document
- `POST /render` — render a `QuoteRequest` into a PNG (or SVG with `format: "svg"`)

## Local Vercel emulation

```bash
npm run vercel:dev
# = vercel dev — runs the serverless function on http://localhost:3000
```

## Notes
- Cold-start fetches twemoji emoji SVGs from the jsDelivr CDN; the result is
  cached in-memory per function instance.
- Bundle size is dominated by `@resvg/resvg-js` (native binary, ~10 MB) and
  font woff files (~250 KB total). Both fit comfortably under Vercel's 50 MB
  zipped / 250 MB unzipped function size limit.
- If you hit the 30 s execution limit on very large quotes, raise
  `functions["api/index.ts"].maxDuration` in `vercel.json` (max depends on
  your Vercel plan).
