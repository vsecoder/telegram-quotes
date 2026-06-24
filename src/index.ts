/**
 * Server bootstrap. Reads PORT from the environment and starts listening.
 */

import { createApp, VERSION } from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

const app = createApp();

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`telegram-quotes v${VERSION} listening on http://localhost:${PORT}`);
  console.log(`API docs: http://localhost:${PORT}/docs`);
});
