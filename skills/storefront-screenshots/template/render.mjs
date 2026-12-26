#!/usr/bin/env node
// Storefront screenshot renderer. Use --stress to check expanded captions.
// Plain Node 22+, no npm install. Renders with the installed Google Chrome over the DevTools protocol.
//
//   node render.mjs <config.json>                 render every frame at every size in the config, plus the search preview
//   node render.mjs <config.json> --only 1,3      only frames 1 and 3 (1-based)
//   node render.mjs <config.json> --size iphone69 only one size (iphone69 | iphone65 | ipad13 | play)
//   node render.mjs <config.json> --html          write the HTML sources only (no Chrome; open them in a browser to tweak)
//   node render.mjs <config.json> --no-preview    skip review files and search preview
//
// Paths in the config are relative to the config file (or absolute, or ~/...). See example.config.json and SKILL.md.
import fs from 'node:fs';
import { inspectCaption } from './inspect.mjs';
import { writeReview } from './preview.mjs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

// ------------------------------------------------------------------ args + config
const argv = process.argv.slice(2);
const VALUE_OPTS = new Set(['--only', '--size', '--out']);
let cfgArg;
for (let i = 0; i < argv.length; i++) { if (VALUE_OPTS.has(argv[i])) i++; else if (!argv[i].startsWith('--')) { cfgArg = argv[i]; break; } }
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined; };
const has = (n) => argv.includes(n);
if (!cfgArg) { console.error('usage: node render.mjs <config.json> [--only 1,2] [--size iphone69] [--html] [--no-preview] [--stress] [--out dir]'); process.exit(1); }
const cfgPath = path.resolve(cfgArg);
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const BASE = path.dirname(cfgPath);
const res = (p) => (p.startsWith('~/') ? path.join(os.homedir(), p.slice(2)) : path.resolve(BASE, p));
const OUT = res(opt('--out') || cfg.out || './out');
const fileUrl = (p) => pathToFileURL(p).href;

// ------------------------------------------------------------------ sizes
// Every size renders at an integer device pixel ratio so the PNG is exactly W x H. Layout is designed on a 440-px-wide
// canvas (the 6.9-inch iPhone at 3x) and scaled with u.
const SIZES = {
  iphone69: { W: 1320, H: 2868, dpr: 3, kind: 'phone' },   // iPhone 6.9"
  iphone65: { W: 1284, H: 2778, dpr: 3, kind: 'phone' },   // optional: iPhone 6.5"
  ipad13: { W: 2064, H: 2752, dpr: 2, kind: 'tablet' },    // iPad 13" (needs iPad captures)
  play: { W: 1080, H: 1920, dpr: 3, kind: 'phone' },       // Google Play phone (9:16)
};

for (const [key,size] of Object.entries(SIZES)) {
  SIZES[key+'Landscape'] = { ...size, W:size.H, H:size.W, landscape:true };
}
const presets = {
  straight: { tilt:'straight', motif:false },
  detail: { closeup:{y:0}, motif:false },
  depth: {},
  raw: { motif:false },
};

// ------------------------------------------------------------------ colour
function hexToHsl(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = Math.round(h * 60 + 360) % 360;
  }
  return [h, Math.round(s * 100), Math.round(l * 100)];
}
const hsl = (h, s, l, a = 1) => `hsl(${Math.round(h)} ${Math.round(Math.max(0, Math.min(100, s)))}% ${Math.round(Math.max(0, Math.min(100, l)))}% / ${a})`;

// Five grounds derived from the brand accent, modelled on clay / sand / umber / dusk / night.
function deriveGrounds(accent, second) {
  const [h, s0, l0] = hexToHsl(accent);
  const s = Math.max(35, Math.min(75, s0));
  const h2 = second ? hexToHsl(second)[0] : (h + 290) % 360; // dusk hue: a cool violet-ish shift unless given
  const lightInk = { ink: hsl(h, 100, 97), sub: hsl(h, 100, 94, 0.84), em: hsl(h, 100, 84) };
  return {
    brand: { ...lightInk, bg: `linear-gradient(rgba(0,0,0,.42) 0%,rgba(0,0,0,.32) 20%,transparent 55%),radial-gradient(90% 50% at 12% 6%,${hsl(h, s + 5, 64)} 0%,transparent 62%),radial-gradient(80% 60% at 100% 100%,${hsl(h, s, 15)} 0%,transparent 70%),linear-gradient(165deg,${hsl(h, s, 50)} 0%,${hsl(h, s + 2, 39)} 52%,${hsl(h, s, 29)} 100%)`, orn: hsl(h, 100, 94, 0.12), floor: hsl(h, s, 8, 0.55) },
    paper: { bg: `radial-gradient(80% 45% at 88% 4%,#FFFFFF 0%,transparent 60%),radial-gradient(70% 50% at 0% 100%,${hsl(h, s * 0.75, 74)} 0%,transparent 70%),linear-gradient(172deg,${hsl(h, s, 96)} 0%,${hsl(h, s * 0.9, 88)} 58%,${hsl(h, s * 0.8, 80)} 100%)`, ink: hsl(h, 45, 12), sub: hsl(h, 32, 30), em: hsl(h, s + 8, Math.min(l0, 36)), orn: hsl(h, s, 42, 0.1), floor: hsl(h, 40, 22, 0.4) },
    deep: { bg: `radial-gradient(90% 50% at 88% 8%,${hsl(h, s * 0.75, 40)} 0%,transparent 62%),radial-gradient(70% 50% at 0% 100%,${hsl(h, 40, 6)} 0%,transparent 70%),linear-gradient(165deg,${hsl(h, s * 0.6, 26)} 0%,${hsl(h, s * 0.55, 17)} 58%,${hsl(h, s * 0.5, 10)} 100%)`, ink: hsl(h, 100, 97), sub: hsl(h, 100, 93, 0.8), em: hsl(h, 82, 72), orn: hsl(h, 82, 72, 0.1), floor: 'rgba(0,0,0,.6)' },
    dusk: { dark: true, bg: `radial-gradient(75% 40% at 50% 36%,${hsl(h, s + 10, 60, 0.42)} 0%,transparent 70%),radial-gradient(60% 40% at 100% 0%,${hsl(h2, 22, 30)} 0%,transparent 70%),linear-gradient(172deg,${hsl(h2, 18, 21)} 0%,${hsl(h2, 16, 14)} 52%,${hsl(h2, 16, 8)} 100%)`, ink: hsl(h, 100, 97), sub: hsl(h, 100, 93, 0.8), em: hsl(h, 82, 72), orn: hsl(h, 82, 72, 0.09), floor: 'rgba(0,0,0,.65)' },
    night: { dark: true, bg: `radial-gradient(75% 42% at 22% 10%,${hsl(h, s + 10, 60, 0.34)} 0%,transparent 68%),radial-gradient(60% 40% at 100% 100%,${hsl(h, s, 42, 0.25)} 0%,transparent 70%),linear-gradient(170deg,${hsl(h, 20, 12)} 0%,${hsl(h, 16, 7)} 58%,${hsl(h, 14, 4)} 100%)`, ink: hsl(h, 30, 94), sub: hsl(h, 12, 68), em: hsl(h, 80, 70), orn: hsl(h, 80, 70, 0.08), floor: 'rgba(0,0,0,.7)' },
  };
}
const GROUNDS = { ...deriveGrounds(cfg.brand?.accent || '#B5532E', cfg.brand?.second), ...(cfg.grounds || {}) };
const AUTO_GROUNDS = ['brand', 'paper', 'deep', 'dusk', 'paper', 'brand', 'deep', 'night', 'paper', 'brand'];

// ------------------------------------------------------------------ images
function pngSize(p) {
  const b = fs.readFileSync(p);
  if (b.toString('ascii', 1, 4) !== 'PNG') throw new Error(`${p} is not a PNG`);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), colorType: b[25] };
}

// ------------------------------------------------------------------ CSS
const DISP = cfg.fonts?.display || '"SF Pro Rounded",ui-rounded,"Arial Rounded MT Bold",system-ui,sans-serif';
const TXT = cfg.fonts?.text || 'system-ui,-apple-system,"SF Pro Text","Helvetica Neue",sans-serif';
// Film grain: a 256 px canvas noise tile made at load time. (An SVG feTurbulence overlay hangs headless Chrome at 3x.)
const GRAIN_JS = `<script>(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const d=x.createImageData(256,256);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%255;d.data[i]=d.data[i+1]=d.data[i+2]=v<128?0:255;d.data[i+3]=Math.abs(v-128)*1.4;}x.putImageData(d,0,0);const u=c.toDataURL();document.querySelectorAll('.grain').forEach((g)=>{g.style.backgroundImage='url('+u+')';g.style.backgroundSize=g.dataset.tile+'px '+g.dataset.tile+'px';});})()</script>`;
const CSS = `html,body{margin:0;background:#000}
.fr{position:relative;overflow:hidden;font-family:${TXT};-webkit-font-smoothing:antialiased}
.fr .bg,.fr .grain{position:absolute;inset:0}
.fr .grain{opacity:.07;pointer-events:none}
.orn{position:absolute;overflow:visible}
.cap{position:absolute;z-index:10}
.cap h1{font-family:${DISP};font-weight:800;margin:0;text-wrap:balance}
.cap h1 em{font-style:normal;color:var(--em)}
.cap p{font-family:${TXT};font-weight:500;margin:0;color:var(--sub);text-wrap:pretty}
.stage{position:absolute;inset:0;perspective-origin:50% 35%}
.rig,.dev{position:absolute;transform-style:preserve-3d}
.dev{left:0;top:0}
.slab{position:absolute;inset:0;background:#1d1815}
.dv-front{position:absolute;inset:0;background:linear-gradient(135deg,#9b928c 0%,#3f3834 22%,#a59c95 48%,#2d2724 74%,#7d746e 100%)}
.dv-front.dk{background:linear-gradient(135deg,#5a524d 0%,#1f1b19 25%,#6b625c 50%,#171412 76%,#4b4440 100%)}
.dv-bez{position:absolute;background:#0a0908}
.dv-scr{position:absolute;overflow:hidden;background:#000}
.dv-scr img{display:block;width:100%;height:100%}
.island{position:absolute;background:#000;z-index:20}
.dv-glare{position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.04) 30%,transparent 42%);pointer-events:none;z-index:30}
.dv-btn{position:absolute;border-radius:2px;background:linear-gradient(90deg,#3a3330,#8d8580,#3a3330)}
.fl{position:absolute;background-repeat:no-repeat}
.floor{position:absolute;border-radius:50%}
`;
const direction = cfg.direction ?? 'auto';
if (!['auto','rtl','ltr'].includes(direction)) throw new Error('direction must be auto, rtl or ltr');
const doc = (inner, title) => `<!doctype html><html lang="${cfg.locale || 'en'}"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}</style></head><body>${inner}${GRAIN_JS}</body></html>`;

// ------------------------------------------------------------------ device
// Titanium band + black bezel + thickness slabs (seen at an angle under CSS perspective) + side buttons + glare.
function device({ src, img, sw, kind, dark, island }) {
  const f = sw / 300;
  const sh = (sw * img.h) / img.w;
  const band = 3.2 * f;
  const bez = kind === 'tablet' ? 0.04 * sw : 0.029 * sw + 1;
  const W = sw + 2 * (band + bez), H = sh + 2 * (band + bez);
  const rs = kind === 'tablet' ? 0.03 * sw : 0.15 * sw, R = rs + band + bez;
  const thick = 9;
  const slabs = Array.from({ length: thick }, (_, i) => `<i class="slab" style="border-radius:${R}px;transform:translateZ(${-(i + 1) * 1.1 * f}px);${i === thick - 1 ? 'box-shadow:0 0 0 1px #0d0b0a' : ''}"></i>`).join('');
  const btn = (side, top, h) => `<i class="dv-btn" style="${side}:${-3 * f}px;width:${5 * f}px;top:${top * H}px;height:${h * H}px;transform:translateZ(${-5 * f}px)"></i>`;
  const btns = kind === 'tablet' ? `${btn('right', 0.1, 0.06)}${btn('right', 0.18, 0.06)}` : `${btn('left', 0.17, 0.045)}${btn('left', 0.25, 0.08)}${btn('left', 0.35, 0.08)}${btn('right', 0.27, 0.12)}`;
  const isl = island && kind === 'phone' ? `<i class="island" style="left:${(sw - 0.31 * sw) / 2}px;top:${0.027 * sw}px;width:${0.31 * sw}px;height:${0.092 * sw}px;border-radius:${0.046 * sw}px"></i>` : '';
  const scrX = band + bez, scrY = band + bez;
  return {
    W, H, sw, sh, scrX, scrY,
    html: `<div class="dev" style="width:${W}px;height:${H}px">${slabs}${btns}
<div class="dv-front ${dark ? 'dk' : ''}" style="border-radius:${R}px"><div class="dv-bez" style="inset:${band}px;border-radius:${R - band}px"><div class="dv-scr" style="left:${bez}px;top:${bez}px;width:${sw}px;height:${sh}px;border-radius:${rs}px"><img src="${src}" alt="">${isl}<div class="dv-glare"></div></div></div></div></div>`,
  };
}

// ------------------------------------------------------------------ motif (giant icon shape behind the phone)
function motifHtml(g, L, tilt, fm = {}) {
  const m = cfg.motif;
  if (!m || fm === false) return '';
  const size = (fm.size ?? m.size ?? 0.8) * L.w;
  const cx = (fm.x ?? m.x ?? (tilt === 'left' ? 0.74 : 0.26)) * L.w;
  const cy = fm.y != null ? fm.y * L.h : L.top + (m.y ?? 0.01) * L.h;
  const rot = fm.rotate ?? m.rotate ?? (tilt === 'left' ? 12 : -12);
  const box = `left:${cx - size / 2}px;top:${cy - size / 2}px;width:${size}px;height:${size}px;transform:rotate(${rot}deg)`;
  if (m.svg) {
    const paint = m.paint === 'stroke' ? `fill="none" stroke="${g.orn}" stroke-width="${m.strokeWidth || 2}" stroke-linecap="round" stroke-linejoin="round"` : `fill="${g.orn}"`;
    return `<svg class="orn" viewBox="${m.viewBox || '0 0 24 24'}" style="${box}"><g ${paint}>${m.svg}</g></svg>`;
  }
  if (m.png) {
    // Luminance mask: the light parts of the icon artwork show in the ground's ornament colour.
    const u = fileUrl(res(m.png));
    return `<div class="orn" style="${box};background:${g.orn};-webkit-mask:url('${u}') center/contain no-repeat;mask:url('${u}') center/contain no-repeat luminance"></div>`;
  }
  return '';
}

// ------------------------------------------------------------------ layout per size
function layout(size, img) {
  const w = size.W / size.dpr, h = size.H / size.dpr;
  const tablet = size.kind === 'tablet';
  const u = tablet ? (w / 440) * 0.72 : w / 440;           // type + geometry unit
  const capTop = 44 * u * (tablet ? 0.9 : 1);
  const top = tablet ? 0.27 * h : (276 / 956) * h * (h / w > 2 ? 1 : 0.96);
  const aspect = img.h / img.w;
  // Device bottom lands at (or just past) the frame's bottom edge, like the reference.
  const swMax = tablet ? 0.66 * w : 300 * u;
  const sw = Math.min(swMax, (h * 1.0 - top) / (aspect + 0.09));
  return { w, h, u, capTop, top, sw, tablet };
}

const TILTS = {
  phone: { left: 'rotateX(9deg) rotateY(-19deg) rotateZ(2.5deg)', right: 'rotateX(8deg) rotateY(18deg) rotateZ(-2.5deg)' },
  tablet: { left: 'rotateX(8deg) rotateY(-13deg) rotateZ(1.5deg)', right: 'rotateX(7deg) rotateY(12deg) rotateZ(-1.5deg)' },
};

// ------------------------------------------------------------------ one frame
function frameHtml(frame, i, sizeKey) {
  const size = SIZES[sizeKey];
  const preset = frame.preset ?? cfg.preset ?? (size.landscape ? 'raw' : 'straight');
  if (!Object.hasOwn(presets, preset)) throw new Error('unknown preset: ' + preset);
  const fr = { ...presets[preset], ...frame };
  const override = fr.screenshots?.[sizeKey];
  if (size.landscape && !override) throw new Error('supply screenshots.'+sizeKey+' with a real landscape capture');
  if (!override && (sizeKey === 'ipad13' || sizeKey === 'play')) {
    throw new Error(`frame ${i + 1}: supply screenshots.${sizeKey} with a real ${sizeKey === 'play' ? 'Android' : 'iPad'} capture`);
  }
  const shotPath = res(override || fr.screenshot);
  const img = pngSize(shotPath);
  if (size.landscape && img.w <= img.h) throw new Error('expected landscape capture for '+sizeKey);
  if (size.landscape && preset !== 'raw') throw new Error('landscape requires preset raw');
  if (preset === 'raw') {
    if (fr.headline || fr.sub || fr.sticker || fr.lift || fr.lifts?.[sizeKey] || fr.closeup)
      throw new Error('raw uses only the capture. Remove captions, stickers, lifts and closeup');
    if (Math.abs(img.w / img.h - size.W / size.H) > .001)
      throw new Error('raw capture must match the export aspect ratio for '+sizeKey);
    return `<img alt="" style="display:block;width:${size.W/size.dpr}px;height:${size.H/size.dpr}px" src="${fileUrl(shotPath)}">`;
  }
  const L = layout(size, img);
  const u = L.u;
  const g = GROUNDS[fr.ground || AUTO_GROUNDS[i % AUTO_GROUNDS.length]];
  if (!g) throw new Error(`frame ${i + 1}: unknown ground "${fr.ground}" (have: ${Object.keys(GROUNDS).join(', ')})`);
  const tilt = fr.tilt || (i % 2 ? 'right' : 'left');
  const rot = tilt === 'straight' ? 'rotateZ(0deg)' : TILTS[size.kind][tilt];
  if (!rot) throw new Error(`frame ${i + 1}: unknown tilt "${tilt}"`);
  const top = L.top + (fr.dy || 0) * u;
  const scale = fr.deviceScale ?? (tilt === 'straight' ? 0.94 : 1);
  const d = device({ src: fileUrl(shotPath), img, sw: scale * L.sw, kind: size.kind, dark: fr.darkDevice ?? g.dark ?? false, island: sizeKey !== 'play' && (fr.island ?? cfg.island ?? true) });
  const left = (L.w - d.W) / 2 + (fr.dx || 0) * u;
  const persp = 1700 * u;

  // Lifted element: a crop of the same screenshot, placed exactly over its spot on the screen, then pushed towards the
  // viewer in its own perspective layer with the rig's rotation (no nested preserve-3d: headless Chrome hangs compositing
  // several 3D-sorted planes at 3x).
  // A different capture has its own geometry. Never reuse pixel coordinates across captures.
  const lift = fr.lifts?.[sizeKey] ?? (override ? null : fr.lift);
  const lifts = (lift ? [].concat(lift) : []).map((lf) => {
    const [cx, cy, cw, ch] = lf.crop;
    if (lf.crop.length !== 4 || !lf.crop.every(Number.isFinite) || cx < 0 || cy < 0 || cw <= 0 || ch <= 0 || cx + cw > img.w || cy + ch > img.h) {
      throw new Error(`frame ${i + 1} (${sizeKey}): crop [${lf.crop}] outside ${img.w}x${img.h}`);
    }
    const sc = d.sw / img.w;
    const w = cw * sc, h = ch * sc;
    const dxDef = 0; // sits over its origin so the original is hidden; nudge with dx to poke past the bezel
    const fl = left + d.scrX + cx * sc + (lf.dx ?? dxDef) * u;
    const ft = top + d.scrY + cy * sc + (lf.dy ?? 0) * u;
    const ox = left + d.W / 2 - fl, oy = top + d.H / 2 - ft;      // rig centre, relative to the lifted box
    const tx = w / 2 - ox, ty = h / 2 - oy;                        // box centre, relative to that origin
    const z = (lf.z ?? 110) * u, r = lf.rotate ?? (tilt === 'left' ? -1.5 : 1.5), s = lf.scale ?? 1.06;
    const rad = (lf.radius ?? 54) * sc;
    const shadow = `0 ${18 * u}px ${40 * u}px rgba(20,14,10,.30),0 ${3 * u}px ${8 * u}px rgba(20,14,10,.14)`;
    return `<div class="stage" style="z-index:8;perspective:${persp}px"><div class="fl" style="left:${fl}px;top:${ft}px;width:${w}px;height:${h}px;border-radius:${rad}px;box-shadow:${shadow};background-image:url('${fileUrl(shotPath)}');background-size:${img.w * sc}px ${img.h * sc}px;background-position:${-cx * sc}px ${-cy * sc}px;transform-origin:${ox}px ${oy}px;transform:${rot} translateZ(${z}px) translate(${tx}px,${ty}px) rotateZ(${r}deg) scale(${s}) translate(${-tx}px,${-ty}px)"></div></div>`;
  }).join('');

  // Stickers: flat images (a mascot, a badge) above everything, in design px of the 440-wide frame. Optional.
  const stickers = (fr.sticker ? [].concat(fr.sticker) : []).map((s) => {
    const sz = (s.size ?? 128) * u;
    return `<img src="${fileUrl(res(s.src))}" alt="" style="position:absolute;z-index:12;left:${(s.x ?? 300) * u}px;top:${(s.y ?? 150) * u}px;width:${sz}px;height:${sz}px;transform:rotate(${s.rotate ?? 0}deg);filter:drop-shadow(0 ${10 * u}px ${14 * u}px rgba(20,14,10,.28))">`;
  }).join('');

  let subject = `<div class="stage" style="perspective:${persp}px"><div class="floor" style="left:${left + 20 * u}px;top:${top + d.H - 40 * u}px;width:${d.W - 40 * u}px;height:${70 * u}px;background:${g.floor};filter:blur(${26 * u}px)"></div>
<div class="rig" style="left:${left}px;top:${top}px;width:${d.W}px;height:${d.H}px;transform:${rot}">${d.html}</div></div>`;
  if (fr.closeup) {
    if (lift) throw new Error(`frame ${i + 1}: remove device lifts when using closeup`);
    const { x = 50, y = 50, zoom = 1 } = fr.closeup;
    if (![x, y, zoom].every(Number.isFinite) || x < 0 || x > 100 || y < 0 || y > 100 || zoom < 1 || top >= L.h) {
      throw new Error(`frame ${i + 1}: closeup needs x/y from 0 to 100, zoom >= 1 and visible space`);
    }
    const height = L.h - top;
    const factor = Math.max(L.w / img.w, height / img.h) * zoom;
    const w = img.w * factor, h = img.h * factor;
    subject = `<div class="detail" style="position:absolute;overflow:hidden;top:${top}px;width:${L.w}px;height:${height}px"><img alt="" src="${fileUrl(shotPath)}" style="position:absolute;width:${w}px;height:${h}px;left:${(L.w - w) * x / 100}px;top:${(height - h) * y / 100}px"></div>`;
  }

  const h1 = (fr.headlineSize || 42) * u, p = (fr.subSize || 20) * u;
  return `<div class="fr" style="width:${L.w}px;height:${L.h}px;--em:${g.em};--sub:${g.sub};color:${g.ink}"><div class="bg" style="background:${g.bg}"></div><div class="grain" data-tile="${Math.round(128 * u)}"></div>${motifHtml(g, L, tilt, fr.motif)}
<div class="cap" dir="${direction}" style="left:${32 * u}px;right:${30 * u}px;top:${L.capTop}px"><h1 style="font-size:${h1}px;line-height:1.06;letter-spacing:${-0.6 * u}px">${fr.headline ?? ''}</h1>${fr.sub ? `<p style="font-size:${p}px;line-height:1.36;margin-top:${14 * u}px;max-width:${340 * u * (L.tablet ? 1.6 : 1)}px">${fr.sub}</p>` : ''}</div>
${subject}${lifts}${stickers}</div>`;
}

// ------------------------------------------------------------------ App Store search-result preview (frames 1-3)
function searchHtml(pngs) {
  const SF = "system-ui,-apple-system,'SF Pro Text','Helvetica Neue',sans-serif", blue = '#0A84FF';
  const a = cfg.app || {};
  const iconSrc = a.icon ? fileUrl(res(a.icon)) : '';
  const ic = (s) => (iconSrc ? `<img src="${iconSrc}" style="width:${s}px;height:${s}px;border-radius:${s * 0.225}px;border:.5px solid rgba(0,0,0,.1);flex:none" alt="">` : `<div style="width:${s}px;height:${s}px;border-radius:${s * 0.225}px;background:${cfg.brand?.accent || '#888'};flex:none"></div>`);
  const shot = (src) => `<img src="${fileUrl(src)}" style="width:114px;height:${Math.round((114 * 2868) / 1320)}px;border-radius:10px;border:.5px solid rgba(0,0,0,.12);display:block;object-fit:cover" alt="">`;
  const mag = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;
  const tabs = ['Today', 'Games', 'Apps', 'Arcade', 'Search'].map((l, k) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;color:${k === 4 ? blue : '#8A8A8E'};font:500 10px/12px ${SF}">${k === 4 ? mag.replace(/17/g, '24') : `<i style="width:22px;height:22px;border-radius:6px;background:currentColor;opacity:.35"></i>`}${l}</div>`).join('');
  const skel = `<div style="padding:18px 16px 0;display:flex;gap:12px;align-items:center;opacity:.55"><div style="width:62px;height:62px;border-radius:14px;background:#E5E5EA"></div><div style="flex:1"><div style="height:13px;width:58%;background:#E5E5EA;border-radius:4px"></div><div style="height:10px;width:40%;background:#EEEEF0;border-radius:4px;margin-top:8px"></div></div><div style="width:64px;height:28px;border-radius:999px;background:#EEEEF3"></div></div>`;
  return `<div style="position:relative;width:390px;height:844px;overflow:hidden;background:#fff;color:#000;font-family:${SF}">
<div style="height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 30px 0 44px;font:600 17px/1 ${SF}"><span>9:41</span><span style="display:flex;gap:6px;align-items:center"><i style="width:18px;height:11px;background:#000;border-radius:2px;opacity:.9"></i><i style="width:25px;height:12px;border:1.5px solid #000;border-radius:4px;opacity:.9"></i></span></div>
<div style="display:flex;gap:10px;align-items:center;padding:6px 16px 10px"><div style="flex:1;height:36px;border-radius:10px;background:#EEEEF0;display:flex;align-items:center;gap:6px;padding:0 8px;color:#8A8A8E">${mag}<span style="color:#000;font:17px/1 ${SF}">${a.searchTerm || a.name || ''}</span></div><span style="color:${blue};font:17px/1 ${SF}">Cancel</span></div>
<div style="padding:8px 16px 0;display:flex;gap:12px;align-items:center">${ic(62)}<div style="flex:1;min-width:0"><div style="font:600 16px/20px ${SF};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${a.name || 'App name'}</div><div style="font:13px/17px ${SF};color:#8A8A8E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.subtitle || ''}</div></div><div style="display:flex;flex-direction:column;align-items:center;gap:3px"><div style="background:#EEEEF3;color:${blue};font:700 15px/1 ${SF};padding:7px 20px;border-radius:999px">Get</div>${a.iap === false ? '' : `<div style="font:9px/1 ${SF};color:#8A8A8E">In-App Purchases</div>`}</div></div>
<div style="display:flex;gap:8px;padding:14px 16px 0">${pngs.map(shot).join('')}</div>
<div style="height:.5px;background:#D1D1D6;margin:18px 16px 0"></div>${skel}
<div style="position:absolute;left:0;right:0;bottom:0;height:83px;background:rgba(249,249,249,.94);border-top:.5px solid #D1D1D6;display:flex;padding-top:7px">${tabs}</div><div style="position:absolute;left:50%;bottom:8px;margin-left:-67px;width:134px;height:5px;border-radius:3px;background:#111"></div></div>`;
}

// ------------------------------------------------------------------ headless Chrome over CDP (no deps)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`timed out after ${ms / 1000}s: ${what}`)), ms).unref())]);

async function launchChrome() {
  const exe = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (!fs.existsSync(exe)) throw new Error(`Chrome not found at ${exe} (set CHROME=/path/to/chrome)`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'storefront-chrome-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--force-color-profile=srgb', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
  let port;
  for (let i = 0; i < 80 && !port; i++) { try { port = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch { await sleep(250); } }
  if (!port) { proc.kill('SIGKILL'); throw new Error('Chrome did not start (no DevToolsActivePort)'); }
  const close = () => { try { proc.kill('SIGKILL'); } catch {} try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} };
  const t = await withTimeout(fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json()), 15000, 'open tab');
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await withTimeout(new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; }), 15000, 'connect');
  let id = 0;
  const pending = new Map(), listeners = new Set();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { const { ok, no } = pending.get(d.id); pending.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); }
    else listeners.forEach((l) => l(d));
  };
  const send = (method, params = {}, ms = 30000) => withTimeout(new Promise((ok, no) => { const i = ++id; pending.set(i, { ok, no }); ws.send(JSON.stringify({ id: i, method, params })); }), ms, method);
  await send('Page.enable');
  return {
    close() { try { ws.close(); } catch {} close(); },
    async shoot(htmlFile, png, w, h, dpr, sizeKey) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: false });
      const loaded = new Promise((r) => { const l = (d) => { if (d.method === 'Page.loadEventFired') { listeners.delete(l); r(); } }; listeners.add(l); });
      await send('Page.navigate', { url: fileUrl(htmlFile) });
      await withTimeout(loaded, 30000, `load ${path.basename(htmlFile)}`);
      const check = await send('Runtime.evaluate', { expression: `(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(i => i.decode()));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      })()`, awaitPromise: true, returnByValue: true }, 30000);
      if (check.exceptionDetails) throw new Error(check.exceptionDetails.exception?.description || 'image decode or layout check failed');
      const review = sizeKey && await inspectCaption(send, w, sizeKey.startsWith('play'), has('--stress'));
      const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } }, 90000);
      fs.mkdirSync(path.dirname(png), { recursive: true });
      fs.writeFileSync(png, Buffer.from(r.data, 'base64'));
      return review;
    },
  };
}

// ------------------------------------------------------------------ main
const frames = cfg.frames || [];
if (!frames.length) { console.error('config has no frames'); process.exit(1); }
const only = opt('--only') ? new Set(opt('--only').split(',').map((n) => +n - 1)) : null;
const sizes = opt('--size') ? [opt('--size')] : cfg.sizes || ['iphone69'];
for (const s of sizes) if (!SIZES[s]) { console.error(`unknown size ${s} (have ${Object.keys(SIZES).join(', ')})`); process.exit(1); }
const slug = (fr, i) => fr.name || `${String(i + 1).padStart(2, '0')}-${(fr.headline || 'screen').replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32)}`;

const jobs = [];
for (const sizeKey of sizes) {
  const size = SIZES[sizeKey];
  frames.forEach((fr, i) => {
    if (only && !only.has(i)) return;
    if (/[/\\]/.test(fr.name)) throw new Error('frame name must be a filename without directories');
    const html = path.join(OUT, 'src', sizeKey, `${slug(fr, i)}.html`);
    if (jobs.some(j => j.html === html)) throw new Error(`duplicate output: ${html}`);
    fs.mkdirSync(path.dirname(html), { recursive: true });
    fs.writeFileSync(html, doc(frameHtml(fr, i, sizeKey), `${cfg.app?.name || 'app'} ${i + 1}`));
    jobs.push({ sizeKey, number:i+1, html, png: path.join(OUT, sizeKey, `${slug(fr, i)}.png`), w: size.W / size.dpr, h: size.H / size.dpr, dpr: size.dpr, W: size.W, H: size.H });
  });
}
if (!jobs.length) throw new Error('no matching frames or sizes');
console.log(`wrote ${jobs.length} HTML sources in ${path.join(OUT, 'src')}`);
if (has('--html')) process.exit(0);

// Hard watchdog: a render can never hang for half an hour.
let browser;
const budget = 30000 + jobs.length * 90000 + 60000;
setTimeout(() => { console.error(`watchdog: render exceeded ${budget / 1000}s, killing Chrome`); browser?.close(); process.exit(2); }, budget).unref();

// Discard stale generated review files before overwriting any PNG they reference.
const previous = path.join(OUT, 'review.json');
if (fs.existsSync(previous)) {
  if (JSON.parse(fs.readFileSync(previous, 'utf8')).generator !== 'storefront-screenshots')
    throw new Error('Unrecognized review.json. Choose a clean output folder.');
  for (const name of ['search-preview.png', 'review.html', 'review.json'])
    fs.rmSync(path.join(OUT, name), { force: true });
} else if (!has('--no-preview') && fs.existsSync(path.join(OUT, 'review.html'))) {
  throw new Error('Existing review.html. Choose a clean output folder.');
}
let failed = 0;
try {
  browser = await launchChrome();
  for (const j of jobs) {
    const t0 = Date.now();
    try {
      j.review = await withTimeout(browser.shoot(j.html, j.png, j.w, j.h, j.dpr, j.sizeKey), 120000, path.basename(j.png));
      const s = pngSize(j.png);
      const ok = s.w === j.W && s.h === j.H && s.colorType === 2;
      if (!ok) failed++;
      for (const note of j.review.warnings) console.warn('  REVIEW '+j.sizeKey+' #'+j.number+': '+note);
      console.log(`  ${ok ? 'ok ' : 'BAD'} ${path.relative(process.cwd(), j.png)}  ${s.w}x${s.h}  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    } catch (e) { failed++; console.error(`  FAIL ${path.basename(j.png)}: ${e.message}`); if (/timed out/.test(e.message)) throw e; }
  }
  if (!failed && !has('--no-preview')) {
    const asset = p => p && path.relative(OUT, res(p));
    const {name,subtitle,description,icon,searchTerm,action} = cfg.app || {};
    const report = {
      generator: 'storefront-screenshots',
      label: cfg.label, locale: cfg.locale || 'en', direction,
      app: {name,subtitle,description,icon:asset(icon),searchTerm,action},
      sets: sizes.map(size => {
        const play = size.startsWith('play');
        const poster = cfg.app?.[play ? 'playPoster' : 'applePoster'];
        const graphic = play ? cfg.app?.featureGraphic : undefined;
        const cover = poster && pngSize(res(poster));
        return {
          size, poster:asset(poster), graphic:asset(graphic), coverWide:cover ? cover.w > cover.h : true,
          frames:jobs.filter(j=>j.sizeKey===size).map(j=>({
            src:path.relative(OUT,j.png), number:j.number, wide:j.W>j.H, ...j.review,
          })),
        };
      }),
    };
    fs.writeFileSync(path.join(OUT,'review.json'), JSON.stringify(report,null,2));
    writeReview(path.join(OUT,'review.html'), [OUT]);
    console.log('  review '+path.join(OUT,'review.html'));
    // Never mix frames from an earlier render into this comparison.
    const firsts = jobs.filter(j=>j.sizeKey==='iphone69' && j.number<=3).map(j=>j.png);
    if (firsts.length===Math.min(frames.length,3) && !cfg.app?.applePoster && report.locale==='en') {
      const html = path.join(OUT, 'src', 'search-preview.html');
      fs.writeFileSync(html, doc(searchHtml(firsts), 'search preview'));
      const png = path.join(OUT, 'search-preview.png');
      await withTimeout(browser.shoot(html, png, 390, 844, 3), 120000, 'search preview');
      console.log(`  ok  ${path.relative(process.cwd(), png)}  (App Store search result, frames 1-${firsts.length})`);
    }
  }
} catch (e) {
  console.error(`render stopped: ${e.message}`);
  failed = failed || 1;
} finally {
  browser?.close();
}
process.exit(failed ? 1 : 0);
