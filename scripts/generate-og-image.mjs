// Generates public/og-image.png (1200x630), the share card for every page.
// Run with `npm run og` and commit the PNG. Colors match the Navy palette used by the site and app.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { PRICE } from "../src/content/site.js";

const NAVY = "#14213a";
const INK = "#172033";
const MUTED = "#5a6477";
const BRASS_INK = "#9a7438";
const PILL_BG = "#fbf6ec";
const PILL_BORDER = "#e7d5b0";
const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";

// The app icon (copied in by `npm run icons`), shown as a rounded badge.
const ICON = `data:image/png;base64,${(await readFile("public/icon-512.png")).toString("base64")}`;

// 24x24 line icons (same set as the site), drawn instead of emoji so they render everywhere.
const ICONS = {
  lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  qr: '<rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M20 14h2v2h-2z"/><path d="M14 20h2v2h-2z"/><path d="M20 20h2v2h-2z"/><path d="M17 17h2v2h-2z"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><path d="M12 18h.01"/>'
};

const pill = (cx, icon, label) => `
  <g transform="translate(${cx}, 0)">
    <rect x="-125" y="-22" width="250" height="44" rx="22" fill="${PILL_BG}" stroke="${PILL_BORDER}" stroke-width="1.5"/>
    <g transform="translate(-92, -10) scale(0.8333)" fill="none" stroke="${BRASS_INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon]}</g>
    <text x="14" y="7" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="600" fill="${INK}">${label}</text>
  </g>`;

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f3f4f7"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="10" fill="${NAVY}"/>

  <!-- The app icon -->
  <clipPath id="badge"><rect x="552" y="92" width="96" height="96" rx="22"/></clipPath>
  <image href="${ICON}" x="552" y="92" width="96" height="96" clip-path="url(#badge)"/>

  <text x="600" y="290" text-anchor="middle" font-family="${FONT}" font-size="72" font-weight="700" letter-spacing="-1" fill="${INK}">Ward Program</text>
  <text x="600" y="352" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="500" fill="${INK}">Private weekly sacrament meeting programs</text>
  <text x="600" y="396" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="400" fill="${MUTED}">for wards of The Church of Jesus Christ of Latter-day Saints</text>

  <g transform="translate(600, 470)">
    ${pill(-290, "lock", "Private by default")}
    ${pill(0, "qr", "QR code sharing")}
    ${pill(290, "phone", "No app required")}
  </g>

  <text x="600" y="574" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="500" fill="${NAVY}">${PRICE.display}/month per ward  ·  ${PRICE.trialDays}-day free trial  ·  www.wardprogram.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("✓ Created public/og-image.png (1200x630)");
