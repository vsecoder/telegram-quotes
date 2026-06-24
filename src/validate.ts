/**
 * Lightweight runtime validation for the render request body.
 *
 * This is a structural guard, not a full schema validator - enough to reject
 * obviously malformed input with a 400 before reaching the renderer. A stricter
 * validator (e.g. a zod mirror of the types) can replace this later.
 */

import type { QuoteRequest } from "./types/index.js";

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

export function validateQuoteRequest(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof body !== "object" || body === null) {
    return { ok: false, errors: ["body must be a JSON object"] };
  }

  const req = body as Partial<QuoteRequest>;

  if (!Array.isArray(req.messages)) {
    errors.push("messages must be an array");
  } else if (req.messages.length === 0) {
    errors.push("messages must contain at least one message");
  } else {
    req.messages.forEach((msg, i) => {
      if (typeof msg !== "object" || msg === null) {
        errors.push(`messages[${i}] must be an object`);
        return;
      }
      const from = (msg as { from?: unknown }).from;
      if (typeof from !== "object" || from === null) {
        errors.push(`messages[${i}].from is required`);
      } else {
        const f = from as { id?: unknown; name?: unknown };
        if (typeof f.id !== "number") errors.push(`messages[${i}].from.id must be a number`);
        if (typeof f.name !== "string") errors.push(`messages[${i}].from.name must be a string`);
      }
    });
  }

  return { ok: errors.length === 0, errors };
}
