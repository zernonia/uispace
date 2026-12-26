// What every Persona style is made of: colours, gradients, genes and two pens. A style draws with
// one set of calls; one pen writes them as SVG for the still picture, the other paints a canvas
// while it moves.
const { sin, cos, abs, max, min, hypot, floor, round, atan2, PI } = Math
const TAU = PI * 2

export type Palette = [ground: string, main: string, second: string, dark: string, accent: string]
type Stop = [at: number, color: string]
/** A gradient in unit space: a pen moves and stretches it with `in`. */
export type Gradient = { r?: 1; key: string; stops: Stop[] }
export type Ink = string | Gradient
export type Traits = Record<string, string | number | undefined>
export type Knob = { value: string | number; set: boolean; list?: readonly string[]; min?: number; max?: number; step?: number }
export type Genes = {
  /** Every trait read so far, with its choices: this is the list of settings. */
  knobs: Record<string, Knob>
  /** One of `list`. A repeated entry is likelier; `all` is what may be asked for by hand. */
  pick<T extends string>(trait: string, list: readonly T[], all?: readonly T[]): T
  num(trait: string, min: number, max: number, step?: number): number
  /** Chance that isn't a setting: where a star sits. */
  raw(trait: string, min?: number, max?: number): number
}
export type PersonaStatus = 'idle' | 'thinking' | 'talking' | 'happy' | 'asleep' | 'oops'
/** Everything a drawing can react to. */
export type Pose = {
  /** Where it looks, -1 to 1 each way. */
  lx: number
  ly: number
  /** Hovered and pressed, 0 to 1, springs. */
  h: number
  press: number
  /** Time that only runs while something happens, and time that always does. */
  a: number
  t: number
  blink: number
  level: number
  state: PersonaStatus
  /** 1 just after the status changed, falling to 0. */
  fresh: number
  /** The pointer over it, in the drawing's 100 by 100, or null. */
  px: number | null
  py: number | null
  hv: number
  sv: number
  lv: number
  hV: number
  pressV: number
  lxV: number
  lyV: number
  move?: string | null
  u: number
  still?: boolean
}
/** The box is 100 by 100. */
export type Pen = {
  /** A path. */ d(path: string, fill?: Ink | null, stroke?: Ink | null, width?: number): void
  /** A circle. */ c(x: number, y: number, r: number, fill?: Ink | null, stroke?: Ink | null, width?: number): void
  /** An ellipse. */ e(x: number, y: number, rx: number, ry: number, fill?: Ink | null, stroke?: Ink | null, width?: number): void
  /** A rectangle with corners. */ r(x: number, y: number, w: number, h: number, corner: number, fill?: Ink | null): void
  /** An arc. */ a(x: number, y: number, r: number, from: number, to: number, stroke: Ink, width: number): void
  /** Points, joined straight or smoothly. */ g(
    points: number[],
    closed: boolean,
    smooth: boolean,
    fill?: Ink | null,
    stroke?: Ink | null,
    width?: number,
    cap?: CanvasLineCap,
  ): void
  /** Move, turn and stretch what follows, until `out`. */ in(x: number, y: number, turn?: number, sx?: number, sy?: number, ox?: number, oy?: number): void
  out(): void
  clip(path: string): void
  alpha(value: number): void
}
export type Art = {
  bg: string
  draw(pen: Pen, pose: Pose): void
  /** Called before a frame; true while something of its own is still moving. */
  step?(pose: Pose, dt: number): boolean
  /** It has a face: it blinks, sleeps and fails by itself, and can stand on no background. */
  face?: boolean
  /** Ears may reach past the frame. */
  pop?: boolean
  /** Moves it can play, with their length in seconds. */
  moves?: Record<string, number>
  /** Take over from an earlier picture, so one turns into the other. */
  now?: unknown
  adopt?(now: never): void
}
export type PersonaStyle = { name: string; art(genes: Genes, colors: Palette): Art }

export const f = (n: number) => +n.toFixed(2)
export const h = (s: string) => {
  let a = 2166136261
  for (let i = 0; i < s.length; i++) {
    a ^= s.charCodeAt(i)
    a = Math.imul(a, 16777619)
  }
  a ^= a >>> 16
  a = Math.imul(a, 2246822507)
  a ^= a >>> 13
  a = Math.imul(a, 3266489909)
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296
}
export const syl = (t: number) => max(0, sin(t * 11) * 0.6 + sin(t * 17.3 + 1) * 0.4) * (sin(t * 2.1) > -0.6 ? 1 : 0.1)

// ---- colour: 14 palettes of five, your own five, or five made from one brand colour
export const INK: Record<string, Palette> = {
  coral: ['#FFD9C2', '#F2643D', '#FFB08A', '#3B1710', '#FFF1E6'],
  sky: ['#CFE9FF', '#2F7DE1', '#8CC4FF', '#0B2244', '#FFF3C9'],
  mint: ['#D3F1DA', '#2E9E6B', '#9BE0B4', '#0C3323', '#FFE9A8'],
  honey: ['#FFE7A3', '#F2A71B', '#FFD463', '#43290A', '#FFFDF2'],
  lilac: ['#E7DCFF', '#7B5BE0', '#BBA5FA', '#211145', '#FFE3F1'],
  rose: ['#FFD6E6', '#E0518C', '#FF9CC2', '#420F28', '#FFF6D9'],
  lagoon: ['#CBF1EE', '#14A3A0', '#83DCD6', '#053433', '#FFF0DC'],
  slate: ['#E9E4D8', '#5B6470', '#A9B2BC', '#171B20', '#FFC857'],
  ember: ['#262B63', '#FF8A5C', '#FFC19E', '#1B1233', '#FFE9D6'],
  citron: ['#174A48', '#F4D35E', '#FBE9A0', '#1B2A1F', '#F6FFF0'],
  fuchsia: ['#4A183D', '#FF6FA3', '#FFB1CC', '#2B0A20', '#FFEFD1'],
  deep: ['#163055', '#67D5B5', '#B6F0DE', '#08201B', '#FFF6E0'],
  brick: ['#F7CFC4', '#A63A46', '#E58A92', '#2A0A10', '#FFEDE1'],
  moss: ['#DCEBC6', '#7A9E3A', '#B9D384', '#23300D', '#FFF5D0'],
  pop: ['#FFE45C', '#FF5470', '#2EC4B6', '#22223B', '#FFFFFF'],
  berry: ['#BDE0FE', '#D62876', '#FFAFCC', '#2D1E4A', '#FFF8E7'],
}
export const lab = (L: number, C: number, H: number) => {
  const a = C * cos(H),
    b = C * sin(H),
    l = (L + 0.3963 * a + 0.2158 * b) ** 3,
    m = (L - 0.1056 * a - 0.0639 * b) ** 3,
    s = (L - 0.0895 * a - 1.2915 * b) ** 3
  return (
    '#' +
    [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2684 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s]
      .map((v) =>
        round(255 * min(1, max(0, v <= 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
export const lch = (hex: string): [number, number, number] => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0515 * b),
    m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b),
    s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b),
    A = 1.978 * l - 2.4286 * m + 0.4506 * s,
    B = 0.0259 * l + 0.7828 * m - 0.8087 * s
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, hypot(A, B), atan2(B, A)]
}
export const brand = (hex: string): Palette => {
  const [L, C, H] = lch(hex)
  return [lab(0.92, min(0.07, C * 0.4), H), hex, lab(min(0.86, L + 0.2), C * 0.6, H), lab(0.24, min(0.07, C * 0.5), H), lab(0.95, 0.05, H + 2.4)]
}
// ---- gradients, made once and moved about with transforms: soft falls away to nothing
export const hx = (v: number) =>
  round(min(1, max(0, v)) * 255)
    .toString(16)
    .padStart(2, '0')
export const soft = (col: string, a = 1): Gradient => ({
  r: 1,
  key: 's' + col + a,
  stops: [
    [0, 1],
    [0.22, 0.9],
    [0.45, 0.62],
    [0.68, 0.27],
    [0.86, 0.07],
    [1, 0],
  ].map(([o, k]): Stop => [o, col + hx(k * a)]),
})
export const radial = (stops: Stop[]): Gradient => ({ r: 1, key: 'r' + stops, stops }),
  linear = (stops: Stop[]): Gradient => ({ key: 'l' + stops, stops })
// Five glowing colours from a palette: neighbours, a pair of opposites, or right round the wheel.
export const glow = (c: Palette, blend: string) => {
  const [, C, H] = lch(c[1]),
    k = max(0.13, min(0.2, C * 1.15)),
    at = ({ near: [0, 0.55, -0.6, 0.95, -0.25], duo: [0, 2.5, 0.4, 2.9, -0.35], wheel: [0, 1.3, 2.7, -1.4, 0.6] } as Record<string, number[]>)[blend]!
  return at.map((d, i) => {
    const y = max(0, cos(H + d - 1.75))
    return lab(min(0.93, [0.66, 0.76, 0.6, 0.83, 0.92][i] + y * [0.17, 0.1, 0.2, 0.06, 0.01][i]), k * [1, 0.95, 1, 0.8, 0.45][i], H + d)
  })
}

// ---- genes: each trait hashes the name on its own. Whatever a style reads becomes a setting.
export const genes = (name: string, set: Traits = {}): Genes => {
  const n = (name ?? '').trim().toLowerCase(),
    knobs: Record<string, Knob> = {},
    g = (k: string) => h(`${k}\u0001${n}`)
  return {
    knobs,
    pick(k, list, all = list) {
      const own = set[k] as never,
        v = all.includes(own) ? own : list[floor(g(k) * list.length)]
      knobs[k] = { list: all, value: v, set: set[k] !== undefined }
      return v
    },
    num(k, a, b, step = 0) {
      let v = (set[k] as number | undefined) ?? a + (b - a) * g(k)
      if (step) v = round(v / step) * step
      knobs[k] = { min: a, max: b, step: step || (b - a) / 50, value: +v.toFixed(3), set: set[k] !== undefined }
      return v
    },
    raw: (k, a = 0, b = 1) => a + (b - a) * g(k + (set.shuffle ?? '')),
  }
}

// ---- pens: the same calls draw on a canvas or write SVG
const paths = /* @__PURE__ */ new Map<string, Path2D>()
const p2d = (d: string) => {
  let p = paths.get(d)
  if (!p) {
    if (paths.size > 4000) paths.clear()
    paths.set(d, (p = new Path2D(d)))
  }
  return p
}
const grads = /* @__PURE__ */ new Map<string, CanvasGradient>()
let tiny: CanvasRenderingContext2D | undefined
const cg = (v: Ink) => {
  if (typeof v === 'string') return v
  let q = grads.get(v.key)
  if (!q) {
    if (grads.size > 3000) grads.clear()
    tiny ??= document.createElement('canvas').getContext('2d')!
    q = v.r ? tiny.createRadialGradient(0, 0, 0, 0, 0, 1) : tiny.createLinearGradient(-1, 0, 1, 0)
    for (const [o, col] of v.stops) q.addColorStop(o, col)
    grads.set(v.key, q)
  }
  return q
}
export const canvasPen = (x: CanvasRenderingContext2D): Pen => {
  const done = (fill?: Ink | null, stroke?: Ink | null, w = 1) => {
    if (fill) {
      x.fillStyle = cg(fill)
      x.fill()
    }
    if (stroke) {
      x.strokeStyle = cg(stroke)
      x.lineWidth = w
      x.stroke()
    }
  }
  return {
    d(d, fill, stroke, w) {
      const p = p2d(d)
      if (fill) {
        x.fillStyle = cg(fill)
        x.fill(p)
      }
      if (stroke) {
        x.strokeStyle = cg(stroke)
        x.lineWidth = w ?? 1
        x.stroke(p)
      }
    },
    c(cx, cy, r, fill, stroke, w) {
      x.beginPath()
      x.arc(cx, cy, max(0, r), 0, TAU)
      done(fill, stroke, w)
    },
    e(cx, cy, rx, ry, fill, stroke, w) {
      x.beginPath()
      x.ellipse(cx, cy, max(0, rx), max(0, ry), 0, 0, TAU)
      done(fill, stroke, w)
    },
    r(a, b, w, hh, rr, fill) {
      if (rr) {
        x.beginPath()
        x.roundRect(a, b, w, hh, rr)
        done(fill)
      } else {
        x.fillStyle = cg(fill!)
        x.fillRect(a, b, w, hh)
      }
    },
    a(cx, cy, r, a0, a1, stroke, w) {
      x.beginPath()
      x.arc(cx, cy, r, a0, a1)
      done(null, stroke, w)
    },
    g(p, closed, soft, fill, stroke, w, cap) {
      const n = p.length
      x.beginPath()
      if (cap) x.lineCap = cap
      if (!soft) {
        x.moveTo(p[0], p[1])
        for (let i = 2; i < n; i += 2) x.lineTo(p[i], p[i + 1])
      } else if (closed) {
        x.moveTo((p[n - 2] + p[0]) / 2, (p[n - 1] + p[1]) / 2)
        for (let i = 0; i < n; i += 2) {
          const j = (i + 2) % n
          x.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[j]) / 2, (p[i + 1] + p[j + 1]) / 2)
        }
      } else {
        x.moveTo(p[0], p[1])
        for (let i = 2; i < n - 2; i += 2) x.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2)
        x.lineTo(p[n - 2], p[n - 1])
      }
      if (closed) x.closePath()
      done(fill, stroke, w)
      if (cap) x.lineCap = 'round'
    },
    in(tx, ty, rot = 0, sx = 1, sy = sx, ox = 0, oy = 0) {
      x.save()
      x.translate(tx + ox, ty + oy)
      if (rot) x.rotate((rot * PI) / 180)
      if (sx !== 1 || sy !== 1) x.scale(sx, sy)
      if (ox || oy) x.translate(-ox, -oy)
    },
    out() {
      x.restore()
    },
    clip(d) {
      x.clip(p2d(d))
    },
    alpha(v) {
      x.globalAlpha = v
    },
  }
}
let uid = 0
export const svgPen = (): Pen & { readonly text: string } => {
  uid = 0 // the same name must write the same text on the server and in the page
  let o = ''
  let al = 1
  const st: [number, string][] = [],
    defs = new Map<string, string>()
  const col = (v?: Ink | null) => {
    if (!v || typeof v === 'string') return v
    let id = defs.get(v.key)
    if (!id) {
      id = `pg${++uid}`
      defs.set(v.key, id)
      const S = v.stops
        .map(([q, h]) => `<stop offset="${f(q)}" stop-color="${h.slice(0, 7)}"${h.length > 7 ? ` stop-opacity="${f(parseInt(h.slice(7), 16) / 255)}"` : ''}/>`)
        .join('')
      o += v.r
        ? `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">${S}</radialGradient>`
        : `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="-1" y1="0" x2="1" y2="0">${S}</linearGradient>`
    }
    return `url(#${id})`
  }
  const pt = (a?: Ink | null, b?: Ink | null, w = 1) => {
    const fill = col(a),
      stroke = col(b)
    return `fill="${fill || 'none'}"${stroke ? ` stroke="${stroke}" stroke-width="${+(+w).toFixed(4)}" stroke-linecap="round" stroke-linejoin="round"` : ''}${al < 1 ? ` opacity="${f(al)}"` : ''}/>`
  }
  return {
    get text() {
      // A long outline drawn several times is written once: it halves the picture of a halo.
      const seen = new Map<string, number>()
      for (const [, d] of o.matchAll(/<path d="([^"]{160,})"/g)) seen.set(d, (seen.get(d) ?? 0) + 1)
      let defs = '', text = o
      for (const [d, times] of seen) {
        if (times < 2) continue
        const id = `pp${++uid}`
        defs += `<path id="${id}" d="${d}"/>`
        text = text.replaceAll(`<path d="${d}"`, `<use href="#${id}"`)
      }
      return defs ? `<defs>${defs}</defs>${text}` : text
    },
    d(d, a, b, w) {
      const q = pt(a, b, w)
      o += `<path d="${d}" ${q}`
    },
    c(x, y, r, a, b, w) {
      const q = pt(a, b, w)
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(max(0, r))}" ${q}`
    },
    e(x, y, rx, ry, a, b, w) {
      const q = pt(a, b, w)
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(max(0, rx))}" ry="${f(max(0, ry))}" ${q}`
    },
    r(x, y, w, hh, rr, a) {
      const q = pt(a)
      o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(hh)}"${rr ? ` rx="${f(rr)}"` : ''} ${q}`
    },
    a(x, y, r, a0, a1, b, w) {
      const q = pt(null, b, w)
      o += `<path d="M${f(x + cos(a0) * r)} ${f(y + sin(a0) * r)}A${f(r)} ${f(r)} 0 ${a1 - a0 > PI ? 1 : 0} 1 ${f(x + cos(a1) * r)} ${f(y + sin(a1) * r)}" ${q}`
    },
    g(p, closed, soft, a, b, w, cap) {
      const paint = pt(a, b, w)
      const n = p.length,
        F = Math.abs(p[0]) + Math.abs(p[1]) < 4 ? (v: number) => +v.toFixed(3) : f,
        q = (i: number) => `${F(p[i])} ${F(p[i + 1])}`,
        m = (i: number, j: number) => `${F((p[i] + p[j]) / 2)} ${F((p[i + 1] + p[j + 1]) / 2)}`
      let d
      if (!soft) {
        d = 'M' + q(0)
        for (let i = 2; i < n; i += 2) d += 'L' + q(i)
      } else if (closed) {
        d = 'M' + m(n - 2, 0)
        for (let i = 0; i < n; i += 2) d += `Q${q(i)} ${m(i, (i + 2) % n)}`
      } else {
        d = 'M' + q(0)
        for (let i = 2; i < n - 2; i += 2) d += `Q${q(i)} ${m(i, i + 2)}`
        d += 'L' + q(n - 2)
      }
      const t = `<path d="${d}${closed ? 'Z' : ''}" ${paint}`
      o += cap ? t.replace('linecap="round"', `linecap="${cap}"`) : t
    },
    in(tx, ty, rot = 0, sx = 1, sy = sx, ox = 0, oy = 0) {
      st.push([al, '</g>'])
      o += `<g transform="translate(${f(tx + ox)} ${f(ty + oy)})${rot ? ` rotate(${f(rot)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${+sx.toFixed(4)} ${+sy.toFixed(4)})` : ''}${ox || oy ? ` translate(${f(-ox)} ${f(-oy)})` : ''}">`
    },
    out() {
      const [a, t] = st.pop()!
      al = a
      o += t
    },
    clip(d) {
      const id = `pc${++uid}`
      o += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`
      st[st.length - 1][1] = '</g>' + st[st.length - 1][1]
    },
    alpha(v) {
      al = v
    },
  }
}

// ---- shared behaviour for the abstract styles
export const amp = (s: Pose) => (s.state === 'talking' ? s.level : s.state === 'happy' ? 0.5 + 0.5 * sin(s.t * 7) : s.state === 'thinking' ? 0.3 + 0.3 * sin(s.t * 3) : 0)
// Squares that turn a quarter when the pointer enters them.
export const flips = (n: number, cols: number) => {
  const x: number[] = Array(n).fill(0),
    v: number[] = Array(n).fill(0),
    to: number[] = Array(n).fill(0)
  let was = -1,
    tick = 0
  return {
    x,
    v,
    step(s: Pose, dt: number) {
      const S = 100 / cols,
        at = s.px === null ? -1 : floor(s.px / S) + floor(s.py! / S) * cols
      if (at !== was && to[at] !== undefined) to[at]++
      was = at
      if (s.state !== 'idle' && s.state !== 'asleep') {
        const k = floor(s.t * (s.state === 'thinking' ? 2.5 : 6))
        if (k !== tick) {
          tick = k
          to[floor(h('z' + k) * n)]++
        }
      }
      let more = false
      for (let i = 0; i < n; i++) {
        if (x[i] === to[i] && !v[i]) continue
        v[i] += (-170 * (x[i] - to[i]) - 17 * v[i]) * dt
        x[i] += v[i] * dt
        if (abs(v[i]) < 0.01 && abs(x[i] - to[i]) < 0.002) {
          x[i] = to[i]
          v[i] = 0
        } else more = true
      }
      return more
    },
  }
}
export const puff = (p: Pen, x: number, y: number, rx: number, ry: number, g: Gradient, rot = 0) => {
  p.in(x, y, rot, rx, ry)
  p.c(0, 0, 1, g)
  p.out()
}
export const W = '#ffffff'
// Behind glass, yellow turns khaki: warm pictures get a cool ground instead.
export const groundOf = (c: Palette, kind: string) => {
  const H0 = lch(c[1])[2],
    H = cos(H0 - 1.65) > 0.35 ? H0 + (H0 < 1.8 ? 2.7 : 0.9) : H0
  return kind === 'night'
    ? [lab(0.44, 0.15, H), lab(0.23, 0.1, H + 0.35)]
    : kind === 'dark'
      ? [lab(0.3, 0.095, H), lab(0.14, 0.055, H + 0.4)]
      : kind === 'light'
        ? [lab(0.99, 0.01, H), lab(0.925, 0.042, H + 0.5)]
        : [lab(0.93, 0.065, H), lab(0.8, 0.105, H + 0.5)]
}

export { TAU }
