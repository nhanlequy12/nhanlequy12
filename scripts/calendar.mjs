// Builds assets/calendar.svg: an isometric contributions calendar for one year.
// Data comes from the public contributions page, so no personal token is needed.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';

const USER = process.env.GH_USER || 'nhanlequy12';
const YEAR = +(process.env.YEAR || 2026);
const OUT = process.env.OUT || 'assets/calendar.svg';

async function load() {
  if (process.env.DATA) return JSON.parse(readFileSync(process.env.DATA, 'utf8'));
  const url = `https://github.com/users/${USER}/contributions?from=${YEAR}-01-01&to=${YEAR}-12-31`;
  const html = await (await fetch(url, { headers: { 'User-Agent': 'calendar-svg' } })).text();
  const tips = {};
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) tips[m[1]] = m[2].trim();
  const days = [];
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    if (!date || !date.startsWith(String(YEAR))) continue;
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const level = +(tag.match(/data-level="(\d)"/)?.[1] || 0);
    const t = tips[id] || '';
    const n = t.match(/^(\d[\d,]*) contribution/);
    days.push([date, n ? +n[1].replace(/,/g, '') : 0, level]);
  }
  if (days.length < 300) throw new Error(`Only parsed ${days.length} days, page layout may have changed`);
  return days.sort();
}

const days = await load();
const C = { paper: '#faf8f3', ink: '#1b1917', muted: '#655d53', orange: '#d97757', terra: '#ad4e2c', soft: '#f6e4da', line: '#e4dccd' };
const SERIF = "Georgia,'Times New Roman',serif", SANS = "'Segoe UI',-apple-system,'Helvetica Neue',Arial,sans-serif", MONO = "Consolas,'SF Mono',Menlo,'Courier New',monospace";
const FACES = [
  ['#ece5d8', '#ddd4c4', '#d2c8b6'],
  ['#f3c7ae', '#e2ad91', '#d49c7f'],
  ['#eb9f7c', '#d78763', '#c97856'],
  ['#d97757', '#bf6243', '#ad5537'],
  ['#ad4e2c', '#933f21', '#82361b'],
];

// stats
const tz = 'Asia/Ho_Chi_Minh';
const today = new Date().toLocaleDateString('en-CA', { timeZone: tz });
const upto = days.filter(d => d[0] <= today);
const total = days.reduce((s, d) => s + d[1], 0);
const maxDay = days.reduce((a, d) => (d[1] > a[1] ? d : a), days[0]);
let best = 0, run = 0;
for (const d of upto) { run = d[1] > 0 ? run + 1 : 0; best = Math.max(best, run); }
let cur = 0;
for (let i = upto.length - 1; i >= 0; i--) { if (upto[i][1] > 0) cur++; else if (i === upto.length - 1) continue; else break; }
const avg = upto.length ? total / upto.length : 0;
const active = days.filter(d => d[1] > 0).length;

// geometry
const W = 880, H = 430, M = 36;
const u = [9, 4.5], v = [-9, 4.5];
const ox = 140, oy = 136;
const jan1 = new Date(Date.UTC(YEAR, 0, 1)).getUTCDay();
const P = (w, d, h = 0) => [ox + w * u[0] + d * v[0], oy + w * u[1] + d * v[1] - h];
const pt = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const max = Math.max(1, maxDay[1]);
const cubes = days.map(([date, n, level], i) => {
  const doy = Math.round((Date.parse(date + 'T00:00:00Z') - Date.UTC(YEAR, 0, 1)) / 864e5);
  const w = Math.floor((doy + jan1) / 7), d = (doy + jan1) % 7;
  const h = n > 0 ? 4 + 52 * Math.sqrt(n / max) : 1.5;
  return { date, n, level: n > 0 ? Math.max(1, level) : 0, w, d, h };
}).sort((a, b) => (a.w + a.d) - (b.w + b.d) || a.w - b.w);

let g = '';
for (const c of cubes) {
  const [t, l, r] = FACES[c.level];
  const A = P(c.w, c.d, c.h), B = P(c.w + 1, c.d, c.h), Cc = P(c.w + 1, c.d + 1, c.h), Dd = P(c.w, c.d + 1, c.h);
  const Bb = P(c.w + 1, c.d), Cb = P(c.w + 1, c.d + 1), Db = P(c.w, c.d + 1);
  g += `<g class="c" style="animation-delay:${(0.3 + c.w * 0.025).toFixed(3)}s"><polygon points="${pt(Dd)} ${pt(Cc)} ${pt(Cb)} ${pt(Db)}" fill="${l}"/><polygon points="${pt(B)} ${pt(Cc)} ${pt(Cb)} ${pt(Bb)}" fill="${r}"/><polygon points="${pt(A)} ${pt(B)} ${pt(Cc)} ${pt(Dd)}" fill="${t}"/></g>`;
}

// callout on the busiest day
const mc = cubes.find(c => c.date === maxDay[0]);
const top = P(mc.w + 0.5, mc.d + 0.5, mc.h);
const mdate = new Date(maxDay[0] + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const label = `${maxDay[1]} on ${mdate}`;
const lw = Math.round(label.length * 11 * 0.62 + 22), ly = Math.max(108, top[1] - 46);
const callout = maxDay[1] > 0 ? `<g class="f" style="animation-delay:1.9s"><line x1="${top[0].toFixed(1)}" y1="${(top[1] - 4).toFixed(1)}" x2="${top[0].toFixed(1)}" y2="${ly + 22}" stroke="${C.terra}" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${top[0].toFixed(1)}" cy="${(top[1] - 2).toFixed(1)}" r="3.5" fill="${C.orange}" class="p"/><rect x="${(top[0] - lw / 2).toFixed(1)}" y="${ly}" width="${lw}" height="22" rx="11" fill="${C.soft}"/><text x="${top[0].toFixed(1)}" y="${ly + 15}" font-family="${MONO}" font-size="11" font-weight="700" fill="${C.terra}" text-anchor="middle">${label}</text></g>` : '';

// month labels along the week axis
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let ml = '';
months.forEach((m, i) => {
  const doy = Math.round((Date.UTC(YEAR, i, 1) - Date.UTC(YEAR, 0, 1)) / 864e5);
  const w = Math.floor((doy + jan1) / 7);
  const p = P(w + 0.5, 7.9);
  ml += `<text x="${p[0].toFixed(1)}" y="${(p[1] + 10).toFixed(1)}" font-family="${MONO}" font-size="10" fill="${C.muted}" text-anchor="middle" class="f" style="animation-delay:${(0.4 + i * 0.05).toFixed(2)}s">${m}</text>`;
});

// stats column
const sx = 650;
const stat = (y, k, val, unit, dl) => `<g class="u" style="animation-delay:${dl}s"><text x="${sx}" y="${y}" font-family="${MONO}" font-size="10.5" fill="${C.muted}" letter-spacing="1.2">${k}</text><text x="${sx}" y="${y + 26}" font-family="${SANS}" font-size="22" font-weight="600" fill="${C.terra}">${val}<tspan dx="5" font-size="13" fill="${C.muted}" font-weight="400">${unit}</tspan></text></g>`;
let s = `<g class="u" style="animation-delay:.5s"><text x="${sx}" y="132" font-family="${MONO}" font-size="10.5" fill="${C.muted}" letter-spacing="1.2">TOTAL IN ${YEAR}</text><text x="${sx}" y="178" font-family="${SANS}" font-size="44" font-weight="600" fill="${C.ink}">${total.toLocaleString('en-US')}</text></g>`;
s += `<line x1="${sx}" y1="196" x2="${W - M}" y2="196" stroke="${C.line}" stroke-width="1.5"/>`;
s += stat(222, 'BEST STREAK', best, best === 1 ? 'day' : 'days', .7);
s += `<g transform="translate(100 0)">${stat(222, 'CURRENT', cur, cur === 1 ? 'day' : 'days', .8)}</g>`;
s += stat(286, 'HIGHEST DAY', maxDay[1], '', .9);
s += `<g transform="translate(100 0)">${stat(286, 'AVG / DAY', '~' + avg.toFixed(2), '', 1)}</g>`;
s += stat(350, 'ACTIVE DAYS', active, `of ${upto.length}`, 1.1);
let lg = `<g class="f" style="animation-delay:1.3s"><text x="${sx}" y="404" font-family="${MONO}" font-size="10" fill="${C.muted}">less</text>`;
FACES.forEach((f, i) => { lg += `<rect x="${sx + 34 + i * 16}" y="394" width="12" height="12" rx="3" fill="${f[0]}" stroke="${f[2]}" stroke-width=".8"/>`; });
lg += `<text x="${sx + 34 + 5 * 16 + 4}" y="404" font-family="${MONO}" font-size="10" fill="${C.muted}">more</text></g>`;

const css = '@keyframes up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@keyframes fade{from{opacity:0}to{opacity:1}}@keyframes rise{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(1.8)}}@keyframes draw{to{stroke-dashoffset:0}}.u{animation:up .9s cubic-bezier(.16,1,.3,1) both}.f{animation:fade 1.2s ease both}.c{animation:rise .7s cubic-bezier(.16,1,.3,1) both}.p{transform-box:fill-box;transform-origin:center;animation:pulse 2.2s ease-in-out infinite}@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
const head = `<text x="${M}" y="52" font-family="${MONO}" font-size="12" fill="${C.terra}" letter-spacing="2" class="u">04 — ACTIVITY</text><text x="${M}" y="92" font-family="${SERIF}" font-size="30" fill="${C.ink}" class="u" style="animation-delay:.1s">Contributions in ${YEAR}</text><line x1="${M + 345}" y1="82" x2="${W - M}" y2="82" stroke="${C.orange}" stroke-width="2" stroke-dasharray="${W}" stroke-dashoffset="${W}" style="animation:draw 1.6s .35s cubic-bezier(.16,1,.3,1) forwards"/><circle cx="${W - M}" cy="82" r="4" fill="${C.orange}" class="p"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none"><style>${css}</style><rect width="${W}" height="${H}" fill="${C.paper}"/><line x1="${M}" y1="0.75" x2="${W - M}" y2="0.75" stroke="${C.line}" stroke-width="1.5"/>${head}<g>${g}</g>${ml}${callout}${s}${lg}</svg>`;
mkdirSync(OUT.replace(/\/[^/]*$/, ''), { recursive: true });
writeFileSync(OUT, svg);
console.log(`wrote ${OUT}: ${days.length} days, total ${total}, best ${best}, current ${cur}, max ${maxDay[1]} on ${maxDay[0]}, avg ${avg.toFixed(2)}`);
