# TODO

Status for the Telegram-style quote renderer. The current active port is the
React component renderer in `src/components`, with `telegram-tt-master` as the
visual reference. Public API types live in `src/types`, OpenAPI in
`src/openapi.ts`, and README is generated with `npm run docs`.

## Covered In Components

- [x] Plain text messages with Telegram-like bubble/header/tail.
- [x] Markdown entities: bold, italic, underline, strike, spoiler, inline code,
      pre/code block.
- [x] Telegram-like HTML entities: bold, italic, underline, strike, links,
      code/pre, blockquote.
- [x] Explicit `entities` override parse-mode parsing.
- [x] Custom emoji in text when `emojiUrl` is provided.
- [x] Reply preview with text and media thumbnail.
- [x] Forwarded header.
- [x] Via bot header.
- [x] Edited marker.
- [x] Grouping of consecutive messages by sender.
- [x] Inline keyboard buttons: equal-width row grid, long label ellipsis,
      URL/webapp/switch/copy/pay/suggested/gift/no-forwards icon variants,
      premium/custom icon via `style.iconUrl`, blue/green/red tints.
- [x] Single photo.
- [x] Photo albums: 2, 3, 4, and complex 5+ layout based on Telegram Desktop /
      Telegram TT logic. Six wide photos render as 1 / 2 / 3 rows.
- [x] Mixed media albums with photo/video/GIF items; video duration and GIF
      badges are shown inside album cells.
- [x] Paid media / paid album preview: locked photo/video/GIF tiles, Telegram
      Stars amount, optional generic placeholder without previews.
- [x] Photo caption.
- [x] Video preview with duration pill.
- [x] Animation/GIF preview with GIF pill.
- [x] Video note.
- [x] Sticker.
- [x] Voice message.
- [x] Document/file row.
- [x] Document row with thumbnail.
- [x] Multiple files as consecutive grouped document messages.
- [x] Audio (music): play button + cover, title + performer + duration.
- [x] Poll/quiz: question, options (percent/text/bar/count), votes footer.
- [x] Contact card with avatar/initials, phone number, and static action row.
- [x] Dice/emoji die message with result value.
- [x] Location/live location: map preview or placeholder, pin, coordinates, and
      live-duration pill.
- [x] Venue: map preview plus title/address information.
- [x] Game: cover, title, and description.
- [x] Invoice/payment: photo, title, description, amount, and pay-button story.
- [x] Checklist / todo messages: title, list type, completed items, completed-by
      labels, and completed counter.
- [x] Web page preview (link preview): site-name/title/description, large photo
      below or small 80px square on the right, `inverted` shows it above the text.
- [x] Web page preview nested media: video, audio, document, and quick button.

## Covered In API Types But Not Yet Fully Covered In Components

- [ ] Full live-location expiry/progress visualization (static renderer currently
      shows only the live duration label).
- [ ] Contact Bot API action buttons are static approximations; no native import
      vCard/add-contact state is modeled.
- [ ] Dice animation frame/result visuals are represented by emoji + value only.
- [ ] Game high-score/play overlays are not modeled.
- [ ] Invoice test labels, provider-specific states, shipping/tip states, and
      paid/unpaid state are not modeled.
- [ ] Paid media purchase/unlocked state and partial-preview policies are static
      approximations; no real payment flow is modeled.

## Not Yet Modeled In Public API

- [ ] Story / story mention / story album preview.
- [ ] Giveaway / giveaway winners.
- [ ] Service/action messages: pinned message, joined/left chat, title/photo
      changes, message auto-delete timer, boost/gift/service events.
- [ ] Forum topic service messages and "open thread" message previews beyond the
      inline button type.
- [ ] Live location progress/expiry visualization.

## Rendering Gaps

- [x] Unicode emoji provider for Satori without requiring `emojiUrl`
      (`emojiBrand` maps to CDN SVG emoji assets).
- [ ] Real syntax highlighting for code blocks. Current implementation is a
      lightweight generic approximation.
- [ ] Expandable blockquote collapsed state. Static renderer currently shows it
      expanded like a regular quote.
- [ ] Photo/video spoiler blur overlay.
- [ ] Light theme visual audit against Telegram TT.

## Pipeline Migration

- [x] `Canvas` component (`src/components/Canvas.tsx`): multiple messages,
      background, padding, grouping → one image.
- [x] `QuoteRequest` (theme, scale, width, background) handled in components
      (`src/components/renderRequest.tsx`).
- [x] Express `POST /render` and `gen-readme` images use the components pipeline.
- [x] Deleted old `src/render/{renderQuote.tsx, h.ts, richText.ts, mediaGrid.tsx,
      constants.ts, layouts/, blocks/}`. Remaining shared libs in `src/render/`:
      `util/icons/theme/fonts/emoji/markdown/html/highlight`.
- [x] Regenerated README/gallery (33 / 34 examples) from the component renderer.
- [ ] Optional: move the remaining 8 shared libs from `src/render/` into a more
      neutral `src/lib/` directory (cosmetic, low priority).
- [ ] Fix `examples/todo`: TodoList currently fails Satori's "div with multiple
      children needs explicit display" rule (one example, gallery skips it).

## Documentation

- [x] OpenAPI is the source of truth for public schema docs.
- [x] README is generated by `npm run docs`.
- [x] Storybook includes examples for text/entities/media/buttons/conversation.
- [ ] Add focused README section that maps Bot API fields to quote API fields.
- [ ] Add migration notes for callers that currently send old album/file shapes.
