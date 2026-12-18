// Generates public/og-image.png (1200x630), the share card for every page.
// Run with `npm run og` and commit the PNG. Colors match the Navy palette used by the site and app.
// The phones show the real program (the template screenshots in public/images/program-templates).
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

const dataUrl = (buffer) => `data:image/png;base64,${buffer.toString("base64")}`;

// The app icon (copied in by `npm run icons`), shown as a rounded badge.
const ICON = dataUrl(await readFile("public/icon-512.png"));

// One phone screen (390x844 at 2x): the top of a template screenshot with the program's tab bar
// at the bottom, as members see it.
const SCREEN_W = 780;
const SCREEN_H = 1688;
const screen = async (look, tabBar) => {
  const bar = await sharp(`public/images/program-templates/${tabBar}.webp`).png().toBuffer();
  const barH = (await sharp(bar).metadata()).height;
  const top = await sharp(`public/images/program-templates/${look}.webp`)
    .extract({ left: 0, top: 0, width: SCREEN_W, height: SCREEN_H - barH })
    .png()
    .toBuffer();
  const png = await sharp({ create: { width: SCREEN_W, height: SCREEN_H, channels: 4, background: "#ffffff" } })
    .composite([{ input: top, top: 0, left: 0 }, { input: bar, top: SCREEN_H - barH, left: 0 }])
    .png()
    .toBuffer();
  return dataUrl(png);
};
const LIGHT = await screen("elegant", "tab-bar-light");
const DARK = await screen("elegant-dark", "tab-bar-dark");

// A navy phone frame around a screen. (x, y) is the frame's top left; w is the frame's width.
let clipId = 0;
const phone = (x, y, w, href) => {
  const pad = w * 0.035;
  const sw = w - pad * 2;
  const sh = sw * (SCREEN_H / SCREEN_W);
  const h = sh + pad * 2;
  const id = `screen${clipId++}`;
  return `
  <rect x="${x + 6}" y="${y + 14}" width="${w}" height="${h}" rx="${w * 0.15}" fill="${NAVY}" opacity="0.18" filter="url(#soft)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.15}" fill="${NAVY}"/>
  <clipPath id="${id}"><rect x="${x + pad}" y="${y + pad}" width="${sw}" height="${sh}" rx="${w * 0.12}"/></clipPath>
  <image href="${href}" x="${x + pad}" y="${y + pad}" width="${sw}" height="${sh}" clip-path="url(#${id})" preserveAspectRatio="xMidYMin slice"/>`;
};

// 24x24 line icons (same set as the site), drawn instead of emoji so they render everywhere.
const ICONS = {
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  qr: '<rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M20 14h2v2h-2z"/><path d="M14 20h2v2h-2z"/><path d="M20 20h2v2h-2z"/><path d="M17 17h2v2h-2z"/>'
};

const pill = (x, width, icon, label) => `
  <g transform="translate(${x}, 0)">
    <rect x="0" y="-22" width="${width}" height="44" rx="22" fill="${PILL_BG}" stroke="${PILL_BORDER}" stroke-width="1.5"/>
    <g transform="translate(18, -10) scale(0.8333)" fill="none" stroke="${BRASS_INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon]}</g>
    <text x="48" y="7" font-family="${FONT}" font-size="19" font-weight="600" fill="${INK}">${label}</text>
  </g>`;

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#eef0f5"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="10" fill="${NAVY}"/>

  <!-- Brand -->
  <clipPath id="badge"><rect x="72" y="62" width="60" height="60" rx="14"/></clipPath>
  <image href="${ICON}" x="72" y="62" width="60" height="60" clip-path="url(#badge)"/>
  <text x="148" y="103" font-family="${FONT}" font-size="32" font-weight="700" letter-spacing="-0.5" fill="${INK}">Ward Program</text>

  <!-- Message -->
  <text x="72" y="190" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="1.5" fill="${BRASS_INK}">SACRAMENT PROGRAMS · WARD BULLETINS</text>
  <text font-family="${FONT}" font-size="60" font-weight="800" letter-spacing="-1.5" fill="${INK}">
    <tspan x="70" y="256">Easy to make.</tspan>
    <tspan x="70" y="326">Beautiful on</tspan>
    <tspan x="70" y="396">every phone.</tspan>
  </text>
  <text font-family="${FONT}" font-size="22" font-weight="400" fill="${MUTED}">
    <tspan x="72" y="446">For wards of The Church of Jesus Christ</tspan>
    <tspan x="72" y="476">of Latter-day Saints. Nothing to download.</tspan>
  </text>

  <g transform="translate(72, 532)">
    ${pill(0, 250, "layout", "Editable templates")}
    ${pill(266, 230, "qr", "QR code sharing")}
  </g>

  <text x="72" y="600" font-family="${FONT}" font-size="20" font-weight="500" fill="${NAVY}">${PRICE.display}/month per ward  ·  ${PRICE.trialDays}-day free trial  ·  wardprogram.com</text>

  <!-- The program members see: Elegant in dark mode behind, light in front -->
  ${phone(700, 96, 236, DARK)}
  ${phone(882, 52, 260, LIGHT)}
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("✓ Created public/og-image.png (1200x630)");
