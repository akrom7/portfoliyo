// Programmatic SVG placeholder generator — no external image hosts.
// Returns a data URI string suitable for <img src>.

export function placeholderImage(
  text: string,
  opts: { w?: number; h?: number; bg?: string; fg?: string } = {}
): string {
  const w = opts.w ?? 1200;
  const h = opts.h ?? 630;
  const bg = opts.bg ?? '#1e3a8a';
  const fg = opts.fg ?? '#ffffff';
  const initials = text.slice(0, 28);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='${bg}'/>
        <stop offset='1' stop-color='${shade(bg, -30)}'/>
      </linearGradient>
    </defs>
    <rect width='${w}' height='${h}' fill='url(#g)'/>
    <g fill='${fg}' opacity='0.12'>
      <circle cx='${w * 0.85}' cy='${h * 0.2}' r='${h * 0.25}'/>
      <circle cx='${w * 0.15}' cy='${h * 0.8}' r='${h * 0.18}'/>
    </g>
    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
      font-family='Space Grotesk, Inter, system-ui, sans-serif'
      font-size='${Math.floor(h / 12)}' font-weight='600' fill='${fg}'>${escape(initials)}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function avatarPlaceholder(name: string, size = 256): string {
  const initials = name
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const palette = ['#2563eb', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const idx = name.charCodeAt(0) % palette.length;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>
    <rect width='${size}' height='${size}' fill='${palette[idx]}'/>
    <text x='50%' y='50%' dominant-baseline='central' text-anchor='middle'
      font-family='Inter, system-ui, sans-serif' font-size='${size / 2.4}' font-weight='600' fill='#fff'>${escape(initials)}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
}

function shade(hex: string, amt: number) {
  const h = hex.replace('#', '');
  const num = parseInt(h, 16);
  let r = (num >> 16) + amt;
  let g = ((num >> 8) & 0xff) + amt;
  let b = (num & 0xff) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}
