/**
 * Generates ProtoIPTV brand assets and section artwork from original SVG
 * source, then rasterises/optimises them with sharp.
 *
 *   npm run assets
 *
 * Outputs: public/brand/*, public/og/*, public/images/**, src/app/icon.svg,
 * src/app/apple-icon.png, src/app/favicon.ico
 *
 * Any image here can later be replaced by a Nano Banana render of the same
 * name and size (see scripts/nanobanana-prompts.json).
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = {
  night: '#070b1a',
  navy: '#0d1430',
  deep: '#121a3d',
  violet: '#7c5cff',
  violet2: '#9b7bff',
  cyan: '#22d3ee',
  white: '#f5f7ff',
  muted: '#9aa4c7',
};

/* ---------- Brand ---------- */
const glyph = (s = 1, fill = '#fff') => `
  <g transform="scale(${s})">
    <rect x="18" y="15" width="7.5" height="34" rx="3.75" fill="${fill}"/>
    <path d="M29.5 16.2 L46.5 26.6 a2.6 2.6 0 0 1 0 4.4 L29.5 41.4 Z" fill="${fill}" stroke="${fill}" stroke-width="2.4" stroke-linejoin="round"/>
  </g>`;

const iconSvg = (size = 64, { rounded = true } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.cyan}"/>
    </linearGradient>
  </defs>
  <rect x="${rounded ? 2 : 0}" y="${rounded ? 2 : 0}" width="${rounded ? 60 : 64}" height="${rounded ? 60 : 64}" rx="${rounded ? 16 : 0}" fill="url(#pg)"/>
  ${glyph(1)}
</svg>`;

const logoSvg = (onDark = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="72" viewBox="0 0 360 72">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
    <linearGradient id="tg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.violet2}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
  </defs>
  <g transform="translate(4 4)"><rect x="2" y="2" width="60" height="60" rx="16" fill="url(#pg)"/>${glyph(1)}</g>
  <text x="84" y="49" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="2" fill="${onDark ? C.white : C.night}">PROTO<tspan fill="url(#tg)">IPTV</tspan></text>
</svg>`;

/* ---------- Shared art background ---------- */
const bg = (w, h, id = 'a') => `
  <defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.navy}"/><stop offset="1" stop-color="#160f3f"/></linearGradient>
    <radialGradient id="gv${id}" cx="0.2" cy="0.15" r="0.7"><stop offset="0" stop-color="${C.violet}" stop-opacity="0.55"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
    <radialGradient id="gc${id}" cx="0.9" cy="0.9" r="0.6"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient>
    <linearGradient id="ac${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
    <pattern id="grid${id}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.04"/></pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg${id})"/>
  <rect width="${w}" height="${h}" fill="url(#grid${id})"/>
  <rect width="${w}" height="${h}" fill="url(#gv${id})"/>
  <rect width="${w}" height="${h}" fill="url(#gc${id})"/>`;

const svg = (w, h, body, id) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg(w, h, id)}${body}</svg>`;

/* Abstract TV interface: tile rows, no third-party marks. */
const screenUi = (x, y, w, h) => {
  const tiles = [];
  const cols = 4, gap = w * 0.025, tw = (w - gap * (cols + 1)) / cols, th = tw * 0.6;
  const palettes = [[C.violet, '#4b3bb3'], [C.cyan, '#1676a0'], ['#ff7ab6', '#7c3aed'], ['#38bdf8', '#312e81'], ['#a78bfa', '#0e7490']];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < cols; c++) {
      const [a, b] = palettes[(r * cols + c) % palettes.length];
      const tx = x + gap + c * (tw + gap), ty = y + h * 0.46 + r * (th + gap * 1.6);
      tiles.push(`<linearGradient id="t${r}${c}${x}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="${tw * 0.06}" fill="url(#t${r}${c}${x})" opacity="${r ? 0.75 : 0.95}"/>`);
    }
  }
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.018}" fill="#0a0f26"/>
    <rect x="${x + gap}" y="${y + gap}" width="${w * 0.58}" height="${h * 0.36}" rx="${w * 0.015}" fill="url(#heroSpot${x})"/>
    <linearGradient id="heroSpot${x}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.violet}"/><stop offset="0.6" stop-color="#3b2a9c"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
    <circle cx="${x + gap + w * 0.29}" cy="${y + gap + h * 0.18}" r="${h * 0.07}" fill="#fff" fill-opacity="0.18"/>
    <path d="M${x + gap + w * 0.282} ${y + gap + h * 0.145} l${h * 0.055} ${h * 0.035} l-${h * 0.055} ${h * 0.035} z" fill="#fff"/>
    <rect x="${x + w * 0.64}" y="${y + gap}" width="${w * 0.33}" height="${h * 0.05}" rx="${h * 0.025}" fill="#fff" fill-opacity="0.85"/>
    <rect x="${x + w * 0.64}" y="${y + gap + h * 0.09}" width="${w * 0.25}" height="${h * 0.035}" rx="${h * 0.017}" fill="#fff" fill-opacity="0.35"/>
    <rect x="${x + w * 0.64}" y="${y + gap + h * 0.15}" width="${w * 0.28}" height="${h * 0.035}" rx="${h * 0.017}" fill="#fff" fill-opacity="0.25"/>
    <rect x="${x + w * 0.64}" y="${y + gap + h * 0.25}" width="${w * 0.14}" height="${h * 0.07}" rx="${h * 0.035}" fill="${C.cyan}"/>
    ${tiles.join('')}`;
};

const heroArt = () => {
  const w = 1200, h = 960;
  return svg(w, h, `
    <ellipse cx="600" cy="840" rx="470" ry="40" fill="#000" opacity="0.35"/>
    <rect x="90" y="150" width="1020" height="620" rx="26" fill="#05081a" stroke="url(#ach)" stroke-width="3"/>
    ${screenUi(116, 176, 968, 568)}
    <rect x="520" y="770" width="160" height="40" rx="8" fill="#0b1130"/>
    <rect x="430" y="806" width="340" height="16" rx="8" fill="#141c45"/>
    <g transform="translate(860 80)">
      <rect width="250" height="84" rx="20" fill="#0d1430" fill-opacity="0.85" stroke="#ffffff" stroke-opacity="0.12"/>
      <circle cx="40" cy="42" r="10" fill="${C.cyan}"/><circle cx="40" cy="42" r="18" fill="none" stroke="${C.cyan}" stroke-opacity="0.4" stroke-width="3"/>
      <rect x="70" y="28" width="150" height="12" rx="6" fill="#fff" fill-opacity="0.85"/>
      <rect x="70" y="48" width="100" height="10" rx="5" fill="#fff" fill-opacity="0.35"/>
    </g>
    <g transform="translate(60 640)">
      <rect width="220" height="200" rx="24" fill="#0d1430" fill-opacity="0.9" stroke="#ffffff" stroke-opacity="0.12"/>
      <rect x="22" y="22" width="176" height="96" rx="12" fill="url(#ach)" opacity="0.9"/>
      <rect x="22" y="136" width="130" height="12" rx="6" fill="#fff" fill-opacity="0.8"/>
      <rect x="22" y="160" width="90" height="10" rx="5" fill="#fff" fill-opacity="0.35"/>
    </g>`, 'h');
};

const experienceArt = () => svg(1200, 900, `
  <g transform="translate(140 120) rotate(-4)">
    <rect width="760" height="480" rx="24" fill="#05081a" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
    ${screenUi(18, 18, 724, 444)}
  </g>
  <g transform="translate(820 360) rotate(6)">
    <rect width="250" height="470" rx="40" fill="#05081a" stroke="#ffffff" stroke-opacity="0.16" stroke-width="3"/>
    <rect x="16" y="16" width="218" height="438" rx="28" fill="#0a0f26"/>
    <rect x="30" y="40" width="190" height="120" rx="16" fill="url(#ace)"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="30" y="${190 + i * 62}" width="190" height="48" rx="12" fill="#ffffff" fill-opacity="${0.12 - i * 0.02}"/><rect x="44" y="${204 + i * 62}" width="${110 - i * 10}" height="10" rx="5" fill="#fff" fill-opacity="0.6"/>`).join('')}
  </g>`, 'e');

const entertainmentArt = () => {
  const cards = [];
  const cols = 5, rows = 3;
  const grads = [[C.violet, '#2a1f73'], [C.cyan, '#0f3b6e'], ['#f472b6', '#4c1d95'], ['#60a5fa', '#1e1b4b'], ['#a78bfa', '#164e63']];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const [a, b] = grads[(r + c * 2) % grads.length];
    const x = 60 + c * 220 + (r % 2) * 40, y = 80 + r * 260;
    cards.push(`<linearGradient id="ec${r}${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <rect x="${x}" y="${y}" width="190" height="230" rx="18" fill="url(#ec${r}${c})" opacity="${0.55 + ((r + c) % 3) * 0.15}"/>
      <circle cx="${x + 95}" cy="${y + 95}" r="${22 + ((r * c) % 3) * 8}" fill="#fff" fill-opacity="0.14"/>
      <rect x="${x + 18}" y="${y + 180}" width="120" height="10" rx="5" fill="#fff" fill-opacity="0.7"/>`);
  }
  return svg(1200, 900, cards.join('') + `<rect width="1200" height="900" fill="url(#fade)"/><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stop-color="${C.night}" stop-opacity="0"/><stop offset="1" stop-color="${C.night}" stop-opacity="0.85"/></linearGradient></defs>`, 'n');
};

/* ---------- Sports (generic geometric, no marks) ---------- */
const sportBody = {
  football: `
    <rect x="80" y="120" width="1040" height="660" rx="12" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="4"/>
    <line x1="600" y1="120" x2="600" y2="780" stroke="#fff" stroke-opacity="0.18" stroke-width="4"/>
    <circle cx="600" cy="450" r="110" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="4"/>
    <rect x="80" y="300" width="150" height="300" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="4"/>
    <rect x="970" y="300" width="150" height="300" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="4"/>
    <circle cx="760" cy="520" r="120" fill="#f5f7ff"/>
    <path d="M760 455 l40 29 -15 47 h-50 l-15 -47 z" fill="#1b2350"/>
    <path d="M760 400 v55 M800 484 l52 -17 M785 531 l32 44 M735 531 l-32 44 M720 484 l-52 -17" stroke="#1b2350" stroke-width="6"/>
    <path d="M500 640 q140 -160 260 -120" fill="none" stroke="url(#acs)" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>`,
  basketball: `
    <path d="M100 780 h1000" stroke="#fff" stroke-opacity="0.15" stroke-width="4"/>
    <path d="M300 780 a300 300 0 0 1 600 0" fill="none" stroke="#fff" stroke-opacity="0.15" stroke-width="4"/>
    <rect x="760" y="130" width="230" height="150" rx="6" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="5"/>
    <rect x="835" y="190" width="80" height="60" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="4"/>
    <ellipse cx="875" cy="290" rx="62" ry="12" fill="none" stroke="${C.cyan}" stroke-width="7"/>
    <path d="M818 296 l20 80 M932 296 l-20 80 M845 296 l12 80 M905 296 l-12 80" stroke="#fff" stroke-opacity="0.45" stroke-width="3"/>
    <circle cx="520" cy="470" r="150" fill="#ff8a3d"/>
    <path d="M370 470 h300 M520 320 v300 M413 365 q107 105 0 210 M627 365 q-107 105 0 210" fill="none" stroke="#3a1d0b" stroke-width="7"/>
    <path d="M300 640 q60 -220 220 -170" fill="none" stroke="url(#acs)" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>`,
  motorsport: `
    <path d="M-20 700 C 250 520, 420 820, 700 620 S 1100 380, 1240 460" fill="none" stroke="#0a0f26" stroke-width="150"/>
    <path d="M-20 700 C 250 520, 420 820, 700 620 S 1100 380, 1240 460" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="5" stroke-dasharray="30 26"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${140 + i * 70}" y="${320 + i * 40}" width="${380 - i * 50}" height="10" rx="5" fill="url(#acs)" opacity="${0.9 - i * 0.15}"/>`).join('')}
    <g transform="translate(640 330)">
      <path d="M0 90 h360 l-30 -50 h-110 l-40 -40 h-110 l-40 40 h-30 z" fill="url(#acs)"/>
      <circle cx="80" cy="96" r="38" fill="#0b1130" stroke="#fff" stroke-opacity="0.7" stroke-width="6"/>
      <circle cx="290" cy="96" r="38" fill="#0b1130" stroke="#fff" stroke-opacity="0.7" stroke-width="6"/>
    </g>
    <g transform="translate(940 120)">${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${c * 34}" y="${r * 34}" width="34" height="34" fill="#fff" fill-opacity="${(r + c) % 2 ? 0.85 : 0.08}"/>`).join('')).join('')}</g>`,
  tennis: `
    <path d="M200 800 L420 160 H780 L1000 800 Z" fill="#132a5e" stroke="#fff" stroke-opacity="0.5" stroke-width="5"/>
    <path d="M270 800 L460 160 M930 800 L740 160 M330 600 H870 M380 420 H820 M600 420 V600" stroke="#fff" stroke-opacity="0.5" stroke-width="4" fill="none"/>
    <path d="M250 480 H950" stroke="#fff" stroke-width="7"/>
    ${Array.from({ length: 20 }, (_, i) => `<path d="M${260 + i * 35} 440 V480" stroke="#fff" stroke-opacity="0.3" stroke-width="2"/>`).join('')}
    <path d="M250 440 H950" stroke="#fff" stroke-opacity="0.6" stroke-width="3"/>
    <circle cx="820" cy="270" r="58" fill="#d9f24a"/>
    <path d="M770 240 q50 30 100 0 M770 300 q50 -30 100 0" fill="none" stroke="#fff" stroke-width="6"/>
    <path d="M420 640 q180 -360 400 -370" fill="none" stroke="url(#acs)" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>`,
  combat: `
    <path d="M600 0 L300 900 H900 Z" fill="#fff" fill-opacity="0.06"/>
    <path d="M100 760 L250 520 H950 L1100 760 Z" fill="#14205a"/>
    ${[0, 1, 2].map((i) => `<path d="M${130 + i * 20} ${700 - i * 70} H${1070 - i * 20}" stroke="${[C.violet, '#fff', C.cyan][i]}" stroke-width="10" stroke-linecap="round" opacity="0.9"/>`).join('')}
    <rect x="120" y="440" width="22" height="330" rx="8" fill="#c7cff5"/>
    <rect x="1058" y="440" width="22" height="330" rx="8" fill="#c7cff5"/>
    <g transform="translate(420 170)">
      <path d="M70 0 h150 a70 70 0 0 1 70 70 v120 a60 60 0 0 1 -60 60 h-170 a60 60 0 0 1 -60 -60 v-120 a70 70 0 0 1 70 -70z" fill="url(#acs)"/>
      <rect x="50" y="250" width="190" height="60" rx="14" fill="#f5f7ff"/>
      <path d="M40 120 a50 50 0 0 1 100 0" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="10"/>
    </g>`,
  more: `
    <g transform="translate(600 450)">
      ${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="rotate(${i * 60})"><rect x="140" y="-55" width="170" height="110" rx="26" fill="${i % 2 ? C.violet : C.cyan}" fill-opacity="${0.35 + (i % 3) * 0.15}"/></g>`).join('')}
      <circle r="120" fill="#0d1430" stroke="url(#acs)" stroke-width="10"/>
      <path d="M-50 -50 h100 v40 a50 50 0 0 1 -100 0 z M-15 40 h30 v35 h25 v18 h-80 v-18 h25 z" fill="#f5f7ff"/>
      <path d="M-50 -40 h-25 a25 25 0 0 0 25 40 M50 -40 h25 a25 25 0 0 1 -25 40" fill="none" stroke="#f5f7ff" stroke-width="8"/>
    </g>`,
};

/* ---------- Blog art ---------- */
const blogBody = {
  'choose-plan': [0, 1, 2].map((i) => `
    <g transform="translate(${190 + i * 290} ${170 - (i === 1 ? 40 : 0)})">
      <rect width="250" height="${i === 1 ? 420 : 360}" rx="26" fill="#0d1430" stroke="${i === 1 ? 'url(#acb)' : '#ffffff'}" stroke-opacity="${i === 1 ? 1 : 0.15}" stroke-width="${i === 1 ? 4 : 2}"/>
      <rect x="28" y="34" width="${100 + i * 20}" height="14" rx="7" fill="#fff" fill-opacity="0.8"/>
      <rect x="28" y="74" width="140" height="40" rx="10" fill="url(#acb)" opacity="${0.6 + i * 0.15}"/>
      ${[0, 1, 2, 3].map((j) => `<circle cx="38" cy="${160 + j * 38}" r="7" fill="${C.cyan}"/><rect x="56" y="${154 + j * 38}" width="${150 - j * 15}" height="10" rx="5" fill="#fff" fill-opacity="0.4"/>`).join('')}
      <rect x="28" y="${i === 1 ? 350 : 296}" width="194" height="40" rx="20" fill="${i === 1 ? C.violet : '#ffffff'}" fill-opacity="${i === 1 ? 1 : 0.12}"/>
    </g>`).join(''),
  network: `
    <g transform="translate(230 360)">
      <rect width="260" height="90" rx="22" fill="#0d1430" stroke="#fff" stroke-opacity="0.2" stroke-width="2"/>
      ${[0, 1, 2, 3].map((i) => `<circle cx="${50 + i * 30}" cy="45" r="7" fill="${i < 3 ? C.cyan : '#fff'}" fill-opacity="${i < 3 ? 1 : 0.3}"/>`).join('')}
      <rect x="70" y="-70" width="10" height="70" rx="5" fill="#c7cff5"/><rect x="180" y="-70" width="10" height="70" rx="5" fill="#c7cff5"/>
    </g>
    ${[0, 1, 2, 3].map((i) => `<path d="M${560 + i * 50} ${250 - i * 30} q${60 + i * 20} ${150 + i * 30} 0 ${300 + i * 60}" fill="none" stroke="url(#acb)" stroke-width="10" stroke-linecap="round" opacity="${1 - i * 0.2}"/>`).join('')}
    <g transform="translate(800 230)">
      <rect width="300" height="200" rx="14" fill="#05081a" stroke="#fff" stroke-opacity="0.2" stroke-width="3"/>
      <rect x="14" y="14" width="272" height="172" rx="8" fill="url(#acb)" opacity="0.85"/>
      <path d="M135 75 l40 25 -40 25z" fill="#fff"/>
      <rect x="120" y="200" width="60" height="30" fill="#141c45"/><rect x="80" y="228" width="140" height="10" rx="5" fill="#141c45"/>
    </g>`,
  epg: `
    <g transform="translate(160 160)">
      <rect width="880" height="520" rx="24" fill="#0a0f26" stroke="#fff" stroke-opacity="0.15" stroke-width="2"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${170 + i * 175}" y="30" width="60" height="12" rx="6" fill="#fff" fill-opacity="0.5"/>`).join('')}
      <rect x="150" y="20" width="3" height="480" fill="${C.cyan}"/>
      ${[0, 1, 2, 3, 4].map((r) => {
        let x = 160; const cells = [];
        const widths = [[260, 180, 320], [140, 380, 200], [300, 200, 200], [200, 260, 240], [360, 160, 180]][r];
        widths.forEach((wd, k) => { cells.push(`<rect x="${x}" y="${70 + r * 86}" width="${wd - 12}" height="70" rx="12" fill="${r === 1 && k === 1 ? 'url(#acb)' : '#ffffff'}" fill-opacity="${r === 1 && k === 1 ? 1 : 0.07 + k * 0.02}"/><rect x="${x + 16}" y="${96 + r * 86}" width="${Math.min(wd - 60, 140)}" height="10" rx="5" fill="#fff" fill-opacity="0.55"/>`); x += wd; });
        return `<rect x="24" y="${70 + r * 86}" width="110" height="70" rx="12" fill="#ffffff" fill-opacity="0.1"/><circle cx="58" cy="${105 + r * 86}" r="16" fill="${r % 2 ? C.violet : C.cyan}" fill-opacity="0.8"/>${cells.join('')}`;
      }).join('')}
    </g>`,
  'login-types': `
    ${[0, 1].map((i) => `
    <g transform="translate(${170 + i * 500} 200)">
      <rect width="360" height="400" rx="28" fill="#0d1430" stroke="${i ? 'url(#acb)' : '#ffffff'}" stroke-opacity="${i ? 1 : 0.18}" stroke-width="${i ? 4 : 2}"/>
      <rect x="32" y="36" width="120" height="16" rx="8" fill="#fff" fill-opacity="0.85"/>
      ${(i ? [0, 1, 2] : [0]).map((j) => `<rect x="32" y="${96 + j * 76}" width="296" height="52" rx="14" fill="#fff" fill-opacity="0.08" stroke="#fff" stroke-opacity="0.15"/><rect x="50" y="${117 + j * 76}" width="${i ? 140 - j * 20 : 240}" height="10" rx="5" fill="#fff" fill-opacity="0.45"/>`).join('')}
      <rect x="32" y="320" width="296" height="48" rx="24" fill="${i ? C.violet : C.cyan}"/>
    </g>`).join('')}
    <path d="M540 400 h120" stroke="url(#acb)" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>`,
};

/* ---------- OG image ---------- */
const ogSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${bg(1200, 630, 'o')}
  <g transform="translate(700 120) rotate(-6)">
    <rect width="480" height="300" rx="20" fill="#05081a" stroke="url(#aco)" stroke-width="3"/>
    ${screenUi(12, 12, 456, 276)}
  </g>
  <g transform="translate(80 150)">
    <g transform="scale(1.5)"><rect x="2" y="2" width="60" height="60" rx="16" fill="url(#aco)"/>${glyph(1)}</g>
  </g>
  <text x="80" y="330" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="84" font-weight="800" letter-spacing="3" fill="${C.white}">PROTO<tspan fill="url(#aco)">IPTV</tspan></text>
  <text x="84" y="398" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="34" font-weight="500" fill="${C.muted}">A better way to stream live TV</text>
  <rect x="84" y="450" width="250" height="56" rx="28" fill="${C.violet}"/>
  <text x="209" y="487" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24" font-weight="700" fill="#fff">protoiptv.net</text>
</svg>`;

/* ---------- ICO (PNG-in-ICO) ---------- */
function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const entries = []; let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length; entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

async function webp(svgStr, file, width) {
  await mkdir(path.dirname(file), { recursive: true });
  let img = sharp(Buffer.from(svgStr));
  if (width) img = img.resize({ width });
  await img.webp({ quality: 80, effort: 6 }).toFile(file);
}

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });

  // Brand
  await writeFile(out('public/brand/protoiptv-icon.svg'), iconSvg(64));
  await writeFile(out('public/brand/protoiptv-logo.svg'), logoSvg(true));
  await writeFile(out('public/brand/protoiptv-logo-light.svg'), logoSvg(false));
  await writeFile(out('src/app/icon.svg'), iconSvg(64));
  for (const s of [192, 512]) await sharp(Buffer.from(iconSvg(s))).png().toFile(out(`public/brand/protoiptv-icon-${s}.png`));
  await sharp(Buffer.from(iconSvg(180, { rounded: false }))).png().toFile(out('src/app/apple-icon.png'));
  const icoPngs = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await sharp(Buffer.from(iconSvg(size))).png().toBuffer() })));
  await writeFile(out('src/app/favicon.ico'), pngToIco(icoPngs));

  // OG
  await sharp(Buffer.from(ogSvg())).png({ compressionLevel: 9 }).toFile(out('public/og/protoiptv-og.png'));

  // Section art
  await webp(heroArt(), out('public/images/hero/hero-screen.webp'));
  await webp(experienceArt(), out('public/images/sections/experience.webp'));
  await webp(entertainmentArt(), out('public/images/sections/entertainment.webp'));
  for (const [k, body] of Object.entries(sportBody)) await webp(svg(1200, 900, body, 's'), out(`public/images/sports/${k}.webp`), 800);
  for (const [k, body] of Object.entries(blogBody)) await webp(svg(1200, 800, body, 'b'), out(`public/images/blog/${k}.webp`), 1200);

  console.log('Assets generated.');
}

main().catch((e) => { console.error(e); process.exit(1); });
