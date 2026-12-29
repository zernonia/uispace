// The theme studio's sums: a few choices in, every token of @uispace/theme that they change out.
// No page and no browser needed (tests/e2e/theme-studio.test.mjs runs it in Node).

export interface Made {
  /** The brand colour, as six hex digits. */
  color: string
  /** Use exactly that colour, even where words on it are hard to read. */
  exact: boolean
  neutral: Neutral
  radius: number
  density: Density
  shadow: Shadow
  font: string
  chart: 'varied' | 'brand'
  /** How long everything takes: 1 as designed. */
  speed: number
  /** How far springs overshoot, or null for each spring's own. */
  bounce: number | null
}
export type Neutral = 'warm' | 'cool' | 'pure' | 'brand' | 'paper'
export type Density = 'compact' | 'regular' | 'roomy'
export type Shadow = 'flat' | 'soft' | 'deep'

export const START: Made = { color: '5356d6', exact: false, neutral: 'warm', radius: 10, density: 'regular', shadow: 'soft', font: 'inter', chart: 'varied', speed: 1, bounce: null }

/** Fonts a computer already has, by feel, so nothing is downloaded. */
export const FONTS: Record<string, [name: string, stack: string]> = {
  inter: ['Inter', '"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'],
  system: ['System', 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'],
  geist: ['Geist', '"Geist", ui-sans-serif, system-ui, sans-serif'],
  human: ['Humanist', 'Seravek, "Gill Sans Nova", Ubuntu, Calibri, "Source Sans 3", "DejaVu Sans", sans-serif'],
  industrial: ['Industrial', 'Bahnschrift, "DIN Alternate", "Franklin Gothic Medium", "Nimbus Sans Narrow", "Arial Narrow", sans-serif'],
  rounded: ['Rounded', 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", Quicksand, Comfortaa, Manjari, "Arial Rounded MT Bold", Calibri, sans-serif'],
  serif: ['Serif', '"Iowan Old Style", "Palatino Linotype", "URW Palladio L", Charter, Georgia, ui-serif, serif'],
  mono: ['Mono', 'ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, "DejaVu Sans Mono", monospace'],
}

// ---------------------------------------------------------------- colour

type Lch = [l: number, c: number, h: number]
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)

export function toLch(hex: string): Lch {
  const n = parseInt(hex.replace('#', ''), 16)
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => lin(v / 255))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360]
}
const rgbOf = ([L, C, H]: Lch) => {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
}
/** The strongest version of a colour that a screen can show. */
export function fit([l, c, h]: Lch): Lch {
  const shows = (x: number) => rgbOf([l, x, h]).every((v) => v >= -0.0005 && v <= 1.0005)
  if (shows(c)) return [l, c, h]
  let lo = 0, hi = c
  for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (shows(mid)) lo = mid; else hi = mid }
  return [l, lo, h]
}
const light = (c: Lch) => { const [r, g, b] = rgbOf(fit(c)).map((v) => Math.min(1, Math.max(0, v))); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const contrast = (a: Lch, b: Lch) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
export function toHex(c: Lch) {
  return rgbOf(fit(c)).map((v) => { const x = Math.min(1, Math.max(0, v)); return Math.round((x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055) * 255).toString(16).padStart(2, '0') }).join('')
}
const n = (v: number, d = 3) => String(+v.toFixed(d))
const css = (c: Lch, a?: number) => { const [l, x, h] = fit(c); return `oklch(${n(l)} ${n(x)} ${n(h, 1)}${a === undefined ? '' : ` / ${a}`})` }
const both = (a: Lch, b: Lch) => `light-dark(${css(a)}, ${css(b)})`

const WHITE: Lch = [1, 0, 0]

/** The brand colour as it is used: on light, on dark, the words on it, and what had to change. */
export function brand(t: Pick<Made, 'color' | 'exact'>) {
  const given = toLch(t.color)
  const [L, C, H] = given
  // A bright colour (yellow, lime) keeps its strength and takes dark words. The rest take white
  // ones, and are darkened until those read.
  const bright = L > 0.74
  const day: Lch = [...given]
  if (!t.exact) {
    if (bright) while (contrast(day, [0.2, 0.04, H]) < 4.5) day[0] += 0.005
    else while (contrast(day, [0.985, 0.004, H]) < 4.5) day[0] -= 0.005
  }
  const night: Lch = [Math.max(L, C < 0.03 ? 0.9 : 0.7), C < 0.03 ? C : Math.min(C, 0.16), H]
  const word: Lch = [0.2, Math.min(C, 0.04), H]
  return { given, day, night, bright, dayWord: bright ? word : [0.99, Math.min(C, 0.004), H] as Lch, nightWord: word, changed: Math.round((given[0] - day[0]) * 100) }
}

// ---------------------------------------------------------------- the tokens

/** Hue and strength of the greys. Warm is how the theme comes. */
const GREYS: Record<Neutral, (h: number) => { h: number; k: number; h2: number }> = {
  warm: () => ({ h: 80, k: 1, h2: 275 }),
  cool: () => ({ h: 250, k: 1.1, h2: 255 }),
  pure: () => ({ h: 0, k: 0, h2: 0 }),
  brand: (h) => ({ h, k: 1.7, h2: h }),
  paper: () => ({ h: 82, k: 1.8, h2: 60 }),
}

export function vars(t: Made): [string, string][] {
  const out: [string, string][] = []
  const b = brand(t)
  const [, C, H] = b.given
  if (t.neutral !== 'warm') {
    const g = GREYS[t.neutral](H)
    const grey = (l1: number, c1: number, l2: number, c2: number) => both([l1, c1 * g.k, g.h], [l2, c2 * g.k, g.h2])
    const paper = t.neutral === 'paper'
    out.push(['--ui-background', paper ? both([0.978, 0.012, 82], [0.19, 0.012, 60]) : grey(0.992, 0.003, 0.185, 0.008)])
    out.push(['--ui-foreground', grey(0.235, 0.012, 0.965, 0.004)])
    out.push(['--ui-muted', paper ? both([0.945, 0.018, 82], [0.25, 0.014, 60]) : grey(0.962, 0.006, 0.245, 0.01)])
    out.push(['--ui-muted-foreground', grey(0.47, 0.012, 0.75, 0.01)])
    out.push(['--ui-border', paper ? both([0.89, 0.02, 80], [0.32, 0.016, 60]) : grey(0.915, 0.008, 0.3, 0.012)])
    out.push(['--us-control-edge', grey(0.61, 0.012, 0.57, 0.014)])
    out.push(['--us-track', grey(0.86, 0.008, 0.36, 0.012)])
    out.push(['--us-raised', paper ? both([0.995, 0.005, 82], [0.23, 0.013, 60]) : both(WHITE, [0.225, 0.01 * g.k, g.h2])])
  }
  if (t.color !== START.color || t.exact) {
    out.push(['--ui-primary', both(b.day, b.night)])
    out.push(['--ui-primary-foreground', both(b.dayWord, b.nightWord)])
    out.push(['--ui-ring', `light-dark(${css(b.day, 0.22)}, ${css(b.night, 0.32)})`])
    out.push(['--ui-ring-border', `light-dark(${css(b.day, 0.7)}, ${css(b.night, 0.8)})`])
    // Words in the brand's colour, on its own tint: dark enough whatever the brand.
    const ink: Lch = [Math.min(b.day[0], 0.5), Math.min(C, 0.17), H]
    while (contrast(ink, [0.93, Math.min(C, 0.04), H]) < 4.6) ink[0] -= 0.01
    out.push(['--us-primary-ink', both(ink, [0.86, Math.min(C, 0.11), H])])
  }
  if (t.radius !== 10) out.push(['--ui-radius', `${t.radius}px`])
  if (t.density !== 'regular') out.push(['--ui-spacing', t.density === 'compact' ? '0.215rem' : '0.285rem'])
  if (t.density === 'compact') out.push(['--ui-font-size', '0.8125rem'])
  if (t.density === 'roomy') out.push(['--ui-font-size', '0.9375rem'])
  if (t.shadow === 'flat') out.push(['--us-shadow-sm', 'none'], ['--us-shadow-md', 'none'], ['--us-shadow-lg', '0 0 0 1px var(--ui-border), 0 8px 20px -8px var(--us-shade)'], ['--us-inset', 'none'])
  if (t.shadow === 'deep') out.push(['--us-shade', `light-dark(${css([0.3, 0.03, t.neutral === 'warm' ? 60 : H], 0.16)}, oklch(0 0 0 / 0.55))`])
  if (t.font !== 'inter') out.push(['--ui-font-sans', FONTS[t.font][1]])
  if (t.chart === 'brand') {
    const steps: [number, number, number][] = [[0, 0.56, 0.72], [38, 0.6, 0.8], [-38, 0.5, 0.66], [76, 0.62, 0.84], [-76, 0.54, 0.74], [150, 0.48, 0.62]]
    steps.forEach(([turn, d, k], i) => i && out.push([`--us-chart-${i + 1}`, both([d, Math.max(0.09, Math.min(C, 0.16)), (H + turn + 360) % 360], [k, Math.max(0.08, Math.min(C, 0.13)), (H + turn + 360) % 360])]))
  }
  if (t.speed !== 1) out.push(['--us-motion-scale', n(t.speed, 2)])
  if (t.bounce !== null) out.push(['--us-motion-bounce', n(t.bounce, 2)])
  return out
}

export const cssOf = (t: Made) => {
  const v = vars(t)
  const own = t.font === 'geist' ? `/* ${FONTS[t.font][0]} is used if your app loads it. */\n` : ''
  return `/* After @import "@uispace/theme" */\n${own}:root,\n[data-us],\n[data-us-scheme] {\n${v.map(([k, x]) => `  ${k}: ${x};`).join('\n')}\n}\n`
}

/** What to say to a coding agent. */
export const promptOf = (t: Made, link: string) => `Apply this uispace theme to the project.

1. Find the global stylesheet that has \`@import "@uispace/theme";\` (add the import if it is missing).
2. Put this after it, replacing any earlier theme block:

\`\`\`css
${cssOf(t).trim()}
\`\`\`

3. If the app has a brand colour, radius or font of its own (Tailwind theme, CSS variables), make them match: brand #${toHex(brand(t).day)}, radius ${t.radius}px, font ${FONTS[t.font][0]}.
4. Check a page with buttons, fields and a menu in light and in dark.

The theme, to look at or change: ${link}
`

// ---------------------------------------------------------------- the link

const KEYS = { color: 'c', exact: 'x', neutral: 'n', radius: 'r', density: 'd', shadow: 's', font: 'f', chart: 'g', speed: 'v', bounce: 'b' } as const

/** Only what differs from how the theme comes: `c=b5502b&n=paper&r=6`. */
export function encode(t: Made) {
  const q = new URLSearchParams()
  for (const [k, short] of Object.entries(KEYS) as [keyof Made, string][]) if (t[k] !== START[k]) q.set(short, t[k] === true ? '1' : String(t[k]))
  return q.toString()
}
/** Links come from anywhere: anything that isn't a value of ours is left at its default. */
export function decode(text: string): Made {
  const q = new URLSearchParams(text)
  const one = <T extends string>(k: string, list: readonly T[], or: T) => (list.includes(q.get(k) as T) ? (q.get(k) as T) : or)
  const num = (k: string, lo: number, hi: number, or: number) => { const v = q.get(k); return v !== null && v !== '' && Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : or }
  return {
    color: /^[\da-f]{6}$/i.test(q.get('c') ?? '') ? q.get('c')!.toLowerCase() : START.color,
    exact: q.get('x') === '1',
    neutral: one('n', ['warm', 'cool', 'pure', 'brand', 'paper'] as const, 'warm'),
    radius: Math.round(num('r', 0, 20, 10)),
    density: one('d', ['compact', 'regular', 'roomy'] as const, 'regular'),
    shadow: one('s', ['flat', 'soft', 'deep'] as const, 'soft'),
    font: one('f', Object.keys(FONTS), 'inter'),
    chart: one('g', ['varied', 'brand'] as const, 'varied'),
    speed: num('v', 0.4, 1.8, 1),
    bounce: q.has('b') ? num('b', 0, 0.6, 0.2) : null,
  }
}

export const PRESETS: [name: string, note: string, theme: string][] = [
  ['Uispace', 'How it comes', ''],
  ['Ink', 'Black, white and sharp', 'c=1c1c1c&n=pure&r=4&s=flat&f=geist'],
  ['Harbour', 'Calm and trustworthy', 'c=0f6fb5&n=cool&r=8&f=system'],
  ['Kiln', 'Clay on paper', 'c=b5502b&n=paper&r=6&s=flat&f=serif&g=brand'],
  ['Meadow', 'Fresh and roomy', 'c=2f7d4f&n=brand&r=14&d=roomy&f=human'],
  ['Marigold', 'Sunny, with dark words', 'c=f2b31b&n=paper&r=12&f=rounded&b=0.4'],
  ['Signal', 'Square, fast and loud', 'c=e0322b&n=pure&r=0&s=flat&f=industrial&v=0.7'],
  ['Console', 'Dense and technical', 'c=0f9d78&n=cool&r=3&d=compact&s=flat&f=mono&v=0.75'],
  ['Blossom', 'Soft and springy', 'c=d9488a&n=brand&r=20&s=deep&f=rounded&b=0.5'],
  ['Ledger', 'A quiet private bank', 'c=1f4e46&n=paper&r=3&d=roomy&f=serif&v=1.2'],
  ['Cobalt', 'Bright blue, deep shadows', 'c=2440d8&n=pure&s=deep&f=geist&g=brand'],
  ['Plum', 'Rich and rounded', 'c=7b3fa0&n=brand&r=16&f=human&g=brand'],
]
