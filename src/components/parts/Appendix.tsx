/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";

/**
 * Bubble tail, ported 1:1 from telegram-tt MessageAppendix.tsx (incoming path).
 * `fill` is the bubble color; sits at the bubble's bottom-left, bottom: -1px.
 */
export function Appendix({ fill }: { fill: string }) {
  const path =
    "M3 17h6V0c-.193 2.84-.876 5.767-2.05 8.782-.904 2.325-2.446 4.485-4.625 6.48A1 1 0 003 17z";
  return (
    <svg
      width="9"
      height="20"
      viewBox="0 0 9 20"
      style={{ position: "absolute", left: -8, bottom: -3 }}
    >
      <path d={path} fill={fill} />
    </svg>
  );
}
