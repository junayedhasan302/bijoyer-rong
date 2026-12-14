"use client";

/**
 * Artistic Bangladesh Map Silhouette SVG
 * Clean vector silhouette representing the geographic outline of Bangladesh.
 */
export const BANGLADESH_MAP_PATH =
  "M148 18 L178 24 L204 16 L222 34 L212 58 L244 68 L286 78 L314 106 L300 132 L336 146 L358 176 L332 204 L302 214 L292 252 L318 282 L308 320 L334 360 L348 414 L328 452 L306 432 L294 374 L268 352 L246 378 L216 392 L192 414 L160 416 L138 394 L126 362 L106 342 L92 292 L76 250 L60 206 L78 168 L58 134 L82 96 L112 72 L124 38 Z";

export function BangladeshMapSvg({ className = "w-full h-full", fill = "currentColor", stroke = "none", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 400 470" className={className} aria-hidden="true">
      <path d={BANGLADESH_MAP_PATH} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Official proportion Bangladesh National Flag:
 * Ratio 10:6, Red disc radius = 1/5 length (20 in 100x60),
 * Center at 9/20 length from hoist (45 in 100x60) and 1/2 height (30 in 100x60).
 */
export function BangladeshFlagSvg({ className = "w-full h-auto", animated = true }) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={`${className} ${animated ? "animate-flag-wave" : ""}`}
      role="img"
      aria-label="গণপ্রজাতন্ত্রী বাংলাদেশের জাতীয় পতাকা"
    >
      <defs>
        <linearGradient id="flagFabricShade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="56%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect width="200" height="120" rx="2" fill="#006A4E" />
      <circle cx="90" cy="60" r="40" fill="#F42A41" />
      <rect width="200" height="120" rx="2" fill="url(#flagFabricShade)" />
    </svg>
  );
}
