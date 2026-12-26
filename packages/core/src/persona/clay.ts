// Clay: one modelled lump that can turn into any other.
import { f, h, lab, lch, soft, radial, linear, puff, W, TAU, type Gradient, type PersonaStyle } from './kit'

const { sin, cos, abs, max, min, floor, PI } = Math
// One lump of clay. Its outline is 40 points and its face 15 numbers, so any shape turns into any other,
// any mood into any other, and a move can borrow both on the way.
const CN = 40,
  rad = (fn: (t: number) => number): number[] => Array.from({ length: CN }, (_, i) => fn((i / CN) * TAU)),
  near = (t: number, a: number, w: number) => {
    let d = abs(t - a) % TAU
    if (d > PI) d = TAU - d
    return Math.exp(-((d / w) ** 2))
  },
  sup = (a: number, b: number, n: number) => (t: number) => (abs(cos(t) / a) ** n + abs(sin(t) / b) ** n) ** (-1 / n),
  UP = PI * 1.5,
  DOWN = PI / 2
const LUMP: Record<string, number[]> = /* @__PURE__ */ (() => ({
  ball: rad(() => 1),
  pebble: rad((t) => 1.02 + 0.07 * cos(2 * t + 0.7) + 0.045 * sin(3 * t + 0.4)),
  egg: rad((t) => 0.99 - 0.09 * sin(t) * -1 * (sin(t) < 0 ? -1.1 : 0.3) + 0.03 * cos(2 * t) * -1),
  bean: rad((t) => 1.06 + 0.08 * cos(2 * t - 1.2) - 0.2 * near(t, PI * 0.93, 0.62)),
  gumdrop: rad((t) => sup(0.98, 1.02, 2.6)(t) * (1 + 0.09 * sin(t)) + 0.05 * (near(t, 0.75, 0.4) + near(t, PI - 0.75, 0.4))),
  block: rad(sup(0.97, 0.94, 4.4)),
  pill: rad(sup(1.2, 0.82, 3)),
  puff: rad((t) => 0.86 + 0.24 * abs(cos(2.5 * (t - UP))) ** 0.8),
  star: rad((t) => 0.95 + 0.17 * cos(5 * (t - UP)) + 0.02 * cos(10 * (t - UP))),
  drop: rad((t) => 0.93 + 0.12 * near(t, UP, 0.75) + 0.34 * near(t, UP, 0.24)),
  heart: rad(
    (t) =>
      1.06 -
      0.45 * near(t, UP, 0.34) +
      0.1 * (near(t, UP - 0.85, 0.5) + near(t, UP + 0.85, 0.5)) +
      0.24 * near(t, DOWN, 0.36) -
      0.09 * (near(t, 0.55, 0.45) + near(t, PI - 0.55, 0.45)),
  ),
}))()
// Each eye: length, thickness, turn, bend. Then mouth width, curve, opening; where it looks; tilt; cheeks.
const dot = (n: number) => [0.1, n, 0, 0]
const FEEL: Record<string, number[]> = /* @__PURE__ */ (() => ({
  calm: [...dot(6.8), ...dot(6.8), 4, 1.7, 0, 0, 0, 0, 0.5],
  glad: [...dot(7.4), ...dot(7.4), 6, 3.4, 0, 0, 0, 0, 0.9],
  laughing: [6.4, 3, 0, 3.4, 6.4, 3, 0, 3.4, 6.6, 2.4, 5.2, 0, -0.1, -4, 1],
  eager: [2.6, 7.4, 90, 0, 2.6, 7.4, 90, 0, 6, 2.4, 4, 0, -0.12, 0, 0.9],
  wow: [...dot(9.4), ...dot(9.4), 3, 0, 4.4, 0, -0.1, 0, 0.3],
  curious: [...dot(8.2), ...dot(8.2), 2.8, 1, 0, 0.34, -0.26, 9, 0.5],
  puzzled: [...dot(8.6), 4.6, 3.2, 14, 0, 3.4, -1.1, 0, -0.12, -0.14, -9, 0.2],
  smug: [5.8, 3.4, 9, -0.5, 5.8, 3.4, 9, -0.5, 5, 2.4, 0, 0.26, -0.05, 4, 0.8],
  shy: [...dot(5.6), ...dot(5.6), 3, 1.5, 0, -0.3, 0.26, -6, 1],
  wary: [6, 3, 0, 0, ...dot(6.8), 4, -0.3, 0, 0.24, 0, 0, 0],
  bored: [6.4, 3, 0, 0, 6.4, 3, 0, 0, 4.6, 0, 0, -0.2, 0.1, 0, 0],
  sleepy: [6.2, 2.7, 0, -2.6, 6.2, 2.7, 0, -2.6, 2.6, 0, 1.7, 0, 0.26, 5, 0.6],
  cosy: [5.6, 2.8, 0, 2.8, 5.6, 2.8, 0, 2.8, 4.2, 2.4, 0, 0, 0.06, 0, 1],
  gloomy: [5, 3.8, -20, 0, 5, 3.8, -20, 0, 4.4, -2.4, 0, 0, 0.26, 0, 0],
  worried: [...dot(7.6), ...dot(7.6), 4.4, -1.9, 0, 0, 0.12, -5, 0.2],
  cross: [6, 3.8, 22, 0, 6, 3.8, 22, 0, 4.4, -2.2, 0, 0, 0.08, 0, 0.3],
}))()
const ease = (u: number) => u * u * (3 - 2 * u),
  hold = (u: number, a = 0.22, b = 0.76) => ease(min(1, u / a)) * ease(min(1, max(0, (1 - u) / (1 - b)))),
  mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k)
// A move changes the pose: q has the outline, the face, where it is, its turn and its stretch. u runs 0 to 1.
type Body = { p: number[]; f: number[]; x: number; y: number; rot: number; sx: number; sy: number; turn: number; turnY: number; burst: number }
const MOVES: Record<string, [seconds: number, (q: Body, u: number) => void]> = {
  wink: [
    0.75,
    (q, u) => {
      const k = hold(u)
      q.f = mix(q.f, [6.4, 3, 0, 3.2, ...q.f.slice(4, 8), 6, 3.4, 0, 0.15, 0, 9, 1], k)
    },
  ],
  nod: [
    0.9,
    (q, u) => {
      q.turnY += sin(u * TAU * 2) * 0.42 * (1 - u)
      q.y += abs(sin(u * TAU)) * 1.5
    },
  ],
  shake: [
    0.9,
    (q, u) => {
      q.turn += sin(u * TAU * 2.5) * 0.65 * (1 - u)
      q.rot += sin(u * TAU * 2.5) * 4 * (1 - u)
    },
  ],
  hop: [
    0.95,
    (q, u) => {
      const j = u < 0.2 ? 0 : u < 0.75 ? sin(((u - 0.2) / 0.55) * PI) : 0,
        sq = u < 0.2 ? sin((u / 0.2) * PI) * 0.2 : u > 0.75 ? sin(((u - 0.75) / 0.25) * PI) * 0.18 * (1.4 - u) * 2 : -0.09 * sin(((u - 0.2) / 0.55) * TAU + PI / 2) ** 2
      q.y -= j * 24
      q.sy -= sq
      q.sx += sq * 0.9
      q.f = mix(q.f, FEEL.eager, hold(u, 0.3, 0.8))
    },
  ],
  flip: [
    1.1,
    (q, u) => {
      const v = ease(min(1, max(0, (u - 0.14) / 0.64))),
        j = sin(v * PI),
        sq = u < 0.16 ? sin((u / 0.16) * PI) * 0.18 : u > 0.78 ? sin(((u - 0.78) / 0.22) * PI) * 0.16 : 0
      q.y -= j * 22
      q.rot += v * 360
      q.sy -= sq
      q.sx += sq
      q.f = mix(q.f, FEEL.laughing, hold(u))
    },
  ],
  twirl: [
    1.15,
    (q, u) => {
      const v = ease(u)
      q.turn += v * TAU * 2
      q.sx -= sin(u * PI) * 0.07
      q.sy += sin(u * PI) * 0.07
    },
  ],
  squish: [
    0.95,
    (q, u) => {
      const k = sin(u * PI * 3.5) * Math.exp(-u * 2.6) * 0.5
      q.sy -= k
      q.sx += k * 0.85
      q.f = mix(q.f, FEEL.cosy, hold(u, 0.1, 0.6))
    },
  ],
  melt: [
    2,
    (q, u) => {
      const k = hold(u, 0.4, 0.62)
      q.p = mix(q.p, LUMP.pill, k)
      q.sy -= k * 0.56
      q.sx += k * 0.2
      q.f = mix(q.f, FEEL.sleepy, k)
    },
  ],
  burst: [
    1.4,
    (q, u) => {
      q.burst = u < 0.42 ? 1 - (1 - u / 0.42) ** 3 : 1 - ease((u - 0.42) / 0.58) ** 1.6
      if (u > 0.8) {
        const w = sin(((u - 0.8) / 0.2) * PI) * 0.1
        q.sx += w
        q.sy += w
      }
    },
  ],
  heart: [
    1.7,
    (q, u) => {
      const k = hold(u, 0.2, 0.8),
        b = 1 + 0.09 * max(0, sin(u * TAU * 3)) * k
      q.p = mix(q.p, LUMP.heart, k)
      q.sx *= b
      q.sy *= b
      q.f = mix(q.f, FEEL.cosy, k)
    },
  ],
  star: [
    1.6,
    (q, u) => {
      const k = hold(u, 0.25, 0.78)
      q.p = mix(q.p, LUMP.star, k)
      q.rot += ease(u) * 360
      q.f = mix(q.f, FEEL.laughing, k)
    },
  ],
  dash: [
    1.2,
    (q, u) => {
      const v = u < 0.45 ? (u / 0.45) ** 3 * 0.5 : 1 - (1 - (u - 0.45) / 0.55) ** 3 * 0.5,
        w = sin(u * PI) ** 2
      q.x += v < 0.5 || u < 0.45 ? v * 190 : (v - 1) * 190
      q.sx += w * 0.3
      q.sy -= w * 0.18
      q.rot += w * 5
      q.f = mix(q.f, FEEL.cross, w)
    },
  ],
}
export const clay: PersonaStyle = {
  name: 'clay',
  art(g, c) {
    const shape = g.pick('shape', Object.keys(LUMP)),
      mood = g.pick('mood', ['calm', 'glad', 'glad', 'curious', 'shy', 'smug', 'cosy', 'eager'], Object.keys(FEEL)),
      mark = g.pick('second clay', ['none', 'dip', 'cap', 'patch']),
      extra = g.pick('extra', ['none', 'none', 'ears', 'sprout', 'bobble', 'arms'], ['none', 'ears', 'sprout', 'bobble', 'arms']),
      size = g.num('size', 27, 31),
      eyes = g.num('eyes', 0.9, 1.25),
      gap = g.num('gap', 7.5, 11.5),
      cheeks = g.pick('cheeks', ['on', 'on', 'off'], ['on', 'off'])

    const [L, C, H] = lch(c[1]),
      pale = L > 0.86 && C < 0.05,
      tone = (d: number, k = 1, t = 0) => lab(min(0.97, max(0.08, L + d)), C * k, H + t),
      [L2, C2, H2] = lch(c[2]),
      ink = L < 0.42 ? lab(0.96, 0.02, H) : lab(0.2, min(0.06, C * 0.4), H),
      dent = tone(0.13, 0.7),
      rose = L < 0.42 ? c[4] : lab(0.68, 0.17, 0.35)
    const lit = (l: number, k: number, t: number) =>
        radial([
          [0, lab(min(0.98, l + 0.13), k * 0.72, t)],
          [0.42, lab(l, k, t)],
          [0.78, lab(l * 0.88, k * 1.04, t - 0.06)],
          [1, lab(l * 0.72, k * 1.02, t - 0.16)],
        ]),
      body = lit(L, C, H),
      body2 = lit(L2, C2, H2),
      l2 = lab(L2, C2, H2),
      d2 = lab(L2 * 0.84, C2, H2 - 0.1)
    const dip = linear([
        [0, l2 + '00'],
        [0.6, l2 + '00'],
        [0.607, l2],
        [1, d2],
      ]),
      cap = linear([
        [0, l2],
        [0.3, l2],
        [0.307, l2 + '00'],
        [1, l2 + '00'],
      ]),
      patch = radial([
        [0, l2],
        [0.6, l2],
        [0.612, l2 + '00'],
        [1, l2 + '00'],
      ]),
      rim = linear([
        [0, W + '55'],
        [0.16, W + '00'],
        [0.8, tone(-0.3) + '00'],
        [1, tone(-0.34) + '5c'],
      ]),
      hot = soft(W, pale ? 0.8 : 0.42),
      shade = soft(lab(0.25, 0.05, lch(c[0])[2]), 0.42),
      blush = soft(rose, 0.6),
      T = c[4]
    const wave = 0.06 * g.raw('wave', -1, 1),
      aim = { p: LUMP[shape], f: FEEL[mood] },
      now = { p: [...aim.p], f: [...aim.f], pv: Array(CN).fill(0) as number[], fv: Array(15).fill(0) as number[] }
    const out: number[] = Array(CN * 2).fill(0)
    return {
      bg: c[0],
      face: true,
      moves: Object.fromEntries(Object.entries(MOVES).map(([k, m]) => [k, m[0]])),
      now,
      adopt(o: typeof now) {
        Object.assign(now, { p: [...o.p], f: [...o.f], pv: [...o.pv], fv: [...o.fv] })
      },
      step(s, dt) {
        const to =
          s.state === 'happy' ? FEEL.laughing : s.state === 'asleep' ? FEEL.sleepy : s.state === 'oops' ? FEEL.worried : s.state === 'thinking' ? FEEL.curious : aim.f
        let more = false
        for (let k = 0, n = Math.ceil(dt / 0.009), q = dt / n; k < n; k++)
          for (const [a, v, t, st, da] of [
            [now.p, now.pv, aim.p, 170, 15],
            [now.f, now.fv, to, 260, 24],
          ] as [number[], number[], number[], number, number][])
            for (let i = 0; i < a.length; i++) {
              v[i] += (-st * (a[i] - t[i]) - da * v[i]) * q
              a[i] += v[i] * q
            }
        for (let i = 0; i < CN; i++)
          if (abs(now.p[i] - aim.p[i]) > 0.002 || abs(now.pv[i]) > 0.01) {
            more = true
            break
          }
        for (let i = 0; i < 15 && !more; i++) if (abs(now.f[i] - to[i]) > 0.02 || abs(now.fv[i]) > 0.1) more = true
        return more
      },
      draw(p, s) {
        const st = s.state,
          face = s.still
            ? st === 'happy'
              ? FEEL.laughing
              : st === 'asleep'
                ? FEEL.sleepy
                : st === 'oops'
                  ? FEEL.worried
                  : st === 'thinking'
                    ? FEEL.curious
                    : aim.f
            : now.f
        const q: Body = { p: s.still ? aim.p : now.p, f: face, x: 0, y: 0, rot: 0, sx: 1, sy: 1, turn: 0, turnY: 0, burst: 0 }
        if (s.move) MOVES[s.move][1](q, s.u)
        const air = st === 'happy' ? abs(sin(s.t * 6)) : 0,
          breath = st === 'asleep' ? sin(s.t * 1.6) * 0.025 : 0
        q.y -= air * 8
        q.sy += air * 0.05 - (st === 'happy' ? 0.05 * (1 - air) : 0) + breath + s.h * 0.03 - s.press * 0.24
        q.sx += -air * 0.03 - breath + s.h * 0.03 + s.press * 0.2
        if (st === 'oops') q.x += sin(s.t * 34) * 2.5 * s.fresh
        if (st === 'thinking') {
          q.rot += sin(s.t * 1.8) * 5
          q.y += sin(s.t * 3.6) * 0.8
        }
        const R = size,
          F = q.f,
          foot = 54 + R,
          tilt = F[13] + s.lx * 5 + q.rot,
          deep = max(0.12, 1 - -q.y / 30)
        puff(p, 50 + q.x + 2, foot + 1, R * 1.12 * q.sx * (0.6 + 0.4 * deep), 7 * (0.6 + 0.4 * deep), shade)
        const lump = (x: number, y: number, r: number, fill: Gradient) => {
          p.in(x - r * 0.34, y - r * 0.42, 0, r * 1.5)
          p.c(0.227, 0.28, 0.667, fill)
          p.out()
        }
        if (q.burst > 0.02)
          for (let i = 0; i < 7; i++) {
            const a = i * 0.9 + 0.4,
              d = q.burst * (25 + (i % 3) * 6)
            lump(50 + cos(a) * d, 53 + sin(a) * d * 0.95, R * (0.16 + (i % 3) * 0.05) * min(1, q.burst * 2.2), i % 3 === 1 ? body2 : body)
          }
        const z = 1 - q.burst * 0.68,
          rMean = R * z
        // Squash from the ground, turn round the middle.
        p.in(50 + q.x + s.lx * 1.5, foot + q.y, 0, q.sx * z, q.sy * z)
        p.in(0, -R - q.burst * 14)
        p.in(0, 0, tilt)
        const at = (a: number, k = 1) => {
          const n = ((((a / TAU) % 1) + 1) % 1) * CN,
            i = floor(n) % CN,
            r = (q.p[i] + (q.p[(i + 1) % CN] - q.p[i]) * (n - floor(n))) * R * k
          return [cos(a) * r, sin(a) * r]
        }
        const wag = s.h * sin(s.t * 9) * 0.16 + (st === 'happy' ? sin(s.t * 12) * 0.3 : 0)
        if (extra === 'ears')
          for (const k of [-1, 1]) {
            const [x, y] = at(UP + k * (0.62 + wag * 0.3), 1.0)
            lump(x, y, R * 0.29, body)
            p.c(x + 0.4, y + 0.6, R * 0.14, l2)
          }
        if (extra === 'arms')
          for (const k of [-1, 1]) {
            const [x, y] = at(k > 0 ? 0.25 - wag * 2.4 - s.h * 0.5 : PI - 0.25 + wag * 2.4 + s.h * 0.5, 1.03)
            lump(x, y, R * 0.2, body)
          }
        if (extra === 'sprout') {
          const [x, y] = at(UP, 0.97),
            b = s.lx * 3 + wag * 14
          p.g([x, y + 2, x + b * 0.3, y - 5, x + b, y - 9], false, true, null, d2, 2.4)
          for (const k of [-1, 1]) {
            p.in(x + b, y - 9, k * 26 + b * 2)
            p.g([0, 0, k * 5, -5, k * 11, -3.5, k * 9, 1.5], true, true, k > 0 ? l2 : d2)
            p.out()
          }
        }
        if (extra === 'bobble') {
          const [x, y] = at(UP, 0.97),
            b = s.lx * 4 + wag * 16
          p.g([x, y + 2, x + b * 0.2, y - 5, x + b, y - 10], false, true, null, tone(-0.16), 2)
          lump(x + b, y - 12, R * 0.17, body2)
        }
        // The body: the same outline under four lights, so nothing has to be clipped.
        const skin = (ox: number, oy: number, rot: number, r: number, fill: Gradient) => {
          const a = (-rot * PI) / 180,
            ca = cos(a),
            sa = sin(a)
          for (let i = 0; i < CN; i++) {
            const t = (i / CN) * TAU,
              k = q.p[i] * R,
              x = cos(t) * k - ox,
              y = sin(t) * k - oy
            out[i * 2] = (x * ca - y * sa) / r
            out[i * 2 + 1] = (x * sa + y * ca) / r
          }
          p.in(ox, oy, rot, r)
          p.g(out, true, true, fill)
          p.out()
        }
        skin(-R * 0.34, -R * 0.44, 0, R * 1.72, body)
        if (mark === 'dip') skin(0, 0, 90 + wave * 200, R * 1.1, dip)
        if (mark === 'cap') skin(0, 0, 90 + wave * 200, R * 1.1, cap)
        if (mark === 'patch') skin(R * 0.62, R * 0.42, 0, R * 0.95, patch)
        skin(0, 0, 62, R * 1.12, rim)
        puff(p, -R * 0.4 - s.lx * 2, -R * 0.5 - s.ly * 2, R * 0.46, R * 0.3, hot, -32)
        // The face sits on a ball, so it slides round the side when it looks away.
        const yaw = s.lx * 0.52 + F[11] + q.turn,
          pitch = s.ly * 0.42 + F[12] + q.turnY,
          on = (x: number, y: number) => {
            const a = x / R + yaw,
              b = y / R + pitch
            return [sin(a) * cos(b * 0.6) * R * 0.92, sin(b) * R * 0.92, cos(a), cos(b)]
          }
        const big = eyes,
          shut = s.blink
        for (const k of [-1, 1]) {
          if (cheeks === 'on' && F[14] > 0.02) {
            const [x, y, w] = on(k * (gap + 5.5), 6)
            if (w > 0.05) {
              p.in(0, 0)
              p.alpha(min(1, F[14]))
              puff(p, x, y, 6 * w, 4, blush)
              p.out()
            }
          }
          const o = k < 0 ? 0 : 4,
            [x, y, w, v] = on(k * gap, -2.5)
          if (w < 0.06) continue
          const len = F[o] * big,
            th = F[o + 1] * big,
            bend = F[o + 3] * big,
            lid = 1 - shut * 0.88 * (abs(bend) > 1 ? 0 : 1)
          for (const [dy, col] of [
            [0.9, dent],
            [0, ink],
          ] as [number, string][]) {
            p.in(x, y + dy, k < 0 ? F[o + 2] : -F[o + 2], w, lid * max(0.2, v))
            if (len < 1) p.c(0, 0, th / 2, col)
            else p.g([-len / 2, bend * 0.4, 0, -bend * 1.1, len / 2, bend * 0.4], false, true, null, col, th)
            p.out()
          }
          if (th > 5.5 * big && lid > 0.6) p.c(x - th * 0.14 * w, y - th * 0.18, th * 0.13, W + 'e6')
        }
        const [mx, my, mw] = on(0, 7.5),
          open = max(F[10], st === 'talking' ? s.level * 6 : 0, s.press * 3)
        if (mw > 0.06) {
          p.in(mx, my, 0, mw, 1)
          const w = F[8],
            u = F[9]
          if (open > 0.5) {
            p.e(0, open * 0.55, w * 0.78, open * 0.8, ink)
            if (open > 2.6) p.e(0, open * 0.95, w * 0.42, open * 0.34, T)
          } else {
            p.g([-w, -u * 0.35 + 0.9, 0, u * 1.25 + 0.9, w, -u * 0.35 + 0.9], false, true, null, dent, 2.3)
            p.g([-w, -u * 0.35, 0, u * 1.25, w, -u * 0.35], false, true, null, ink, 2.3)
          }
          p.out()
        }
        p.out()
        p.out()
        p.out()
        if (st === 'thinking') for (let i = 0; i < 3; i++) lump(68 + i * 7, 17 - i * 1.5 - max(0, sin(s.t * 5 - i * 0.8)) * 3, 2.4 + i * 0.5, body2)
        if (st === 'asleep')
          for (let i = 0; i < 2; i++) {
            const u = (s.t * 0.4 + i * 0.5) % 1
            p.in(70 + u * 9, 30 - u * 18, 0, 0.5 + u * 0.7)
            p.alpha(sin(u * PI))
            p.g([-3, -3, 3, -3, -3, 3, 3, 3], false, false, null, tone(-0.2), 2)
            p.out()
          }
      },
    }
  },
}

/** Clay's moods, for `traits.mood`, and the moves it can play. */
export const CLAY_MOODS = [
  'calm',
  'glad',
  'laughing',
  'eager',
  'wow',
  'curious',
  'puzzled',
  'smug',
  'shy',
  'wary',
  'bored',
  'sleepy',
  'cosy',
  'gloomy',
  'worried',
  'cross',
] as const
export const CLAY_MOVES = ['wink', 'nod', 'shake', 'hop', 'flip', 'twirl', 'squish', 'melt', 'burst', 'heart', 'star', 'dash'] as const
