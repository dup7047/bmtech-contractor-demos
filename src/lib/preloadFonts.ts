import { preload } from "react-dom";

/** Preload above-the-fold font files (server components only) so the web-font swap lands before first paint. */
export function preloadFonts(files: (string | { src: string })[]) {
  for (const f of files) {
    const href = typeof f === "string" ? f : f.src;
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
}
