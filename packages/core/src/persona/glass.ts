// Glass: light, not lines. Soft gradients moved and stretched, so there is no blur to compute.
import { f, h, lab, lch, soft, radial, linear, glow, amp, puff, W, groundOf, hx, TAU, type Genes, type Palette, type Pen, type PersonaStyle, type Pose } from './kit'

const { sin, cos, max, min, hypot, floor, atan2, PI } = Math
const mesh = (g: Genes, c: Palette, n: number, blend: string) => {
  const G = glow(c, blend),
    L = Array.from({ length: n }, (_, i) => ({
      g: soft(G[i % 5], 0.95),
      x: g.raw('x' + i, 12, 88),
      y: g.raw('y' + i, 12, 88),
      r: g.raw('r' + i, 38, 62),
      k: g.raw('k' + i, 0.7, 1.4),
      v: g.raw('v' + i, 0.6, 1.3) * (i % 2 ? 1 : -1),
      a: g.raw('a' + i, 0, TAU),
      d: g.raw('d' + i, 9, 22),
    }))
  const base = G[4]
  return (p: Pen, s: Pose, z = 1) => {
    p.r(-20, -20, 140, 140, 0, base)
    L.forEach((b, i) => {
      const a = b.a + s.a * b.v,
        pull = i === 0 ? 24 : 7
      puff(p, b.x + cos(a) * b.d + s.lx * pull, b.y + sin(a * 0.9) * b.d + s.ly * pull, b.r * z * (1 + s.h * 0.1 + amp(s) * 0.22), b.r * b.k * z, b.g, a * 40)
    })
  }
}
const gleam = /* @__PURE__ */ soft(W, 0.95),
  haze = /* @__PURE__ */ soft(W, 0.55)
export const aura: PersonaStyle = {
  name: 'aura',
  art(g, c) {
    const n = g.num('lights', 3, 7, 1),
      blend = g.pick('blend', ['near', 'wheel']),
      shine = g.pick('shine', ['soft', 'none']),
      m = mesh(g, c, n, blend)
    return {
      bg: glow(c, blend)[4],
      draw(p, s) {
        m(p, s, 1 - s.press * 0.12)
        if (shine === 'soft') puff(p, 34 - s.lx * 9, 24 - s.ly * 9, 34, 25, haze, -24)
      },
    }
  },
}

export const orb: PersonaStyle = {
  name: 'orb',
  art(g, c) {
    const size = g.num('size', 35, 42),
      blend = g.pick('blend', ['near', 'near', 'duo', 'wheel']),
      gloss = g.num('gloss', 0.55, 1),
      ground = g.pick('ground', ['light', 'dark', 'colour']),
      flow = g.num('flow', 0.4, 1),
      G = glow(c, blend),
      dark = ground === 'dark',
      [hi, lo] = groundOf(c, ground),
      sky = linear([
        [0, hi],
        [1, lo],
      ])
    g.knobs.blend.list = ['near', 'duo', 'wheel']
    const [L0, C0, H] = lch(G[0]),
      T0 = g.raw('t', 0, TAU),
      clip = 'M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z',
      white = lab(0.985, 0.02, H)
    // Lit from inside: brightest low in the ball, deepening to its own colour at the edge, never to grey.
    const base = radial([
        [0, lab(min(0.95, L0 + 0.22), C0 * 0.8, H)],
        [0.45, G[0]],
        [1, lab(L0 * 0.74, C0 * 1.15, H - 0.25)],
      ]),
      depth = radial([
        [0, lab(0.45, 0.2, H - 0.3) + '00'],
        [0.6, lab(0.45, 0.2, H - 0.3) + '00'],
        [0.85, lab(0.45, 0.2, H - 0.3) + '24'],
        [1, lab(0.42, 0.2, H - 0.4) + '80'],
      ]),
      band = radial([
        [0, W + '00'],
        [0.62, W + '00'],
        [0.9, W + '52'],
        [1, W + '00'],
      ])
    const S = [1, 2, 3].map((i) => {
        const [l, k, a] = lch(G[i])
        return soft(lab(max(l, L0 - 0.02), k * 1.05, a), 0.82)
      }),
      core = soft(lab(min(0.96, L0 + 0.25), C0 * 0.55, H), 0.55),
      cast = soft(lab(dark ? 0.62 : 0.55, 0.19, H), dark ? 0.6 : 0.5),
      pool = soft(lab(0.93, 0.12, lch(G[1])[2]), 0.8)
    return {
      bg: lo,
      draw(p, s) {
        const R = size * (1 + s.h * 0.045 + amp(s) * 0.07 - s.press * 0.09),
          x = 50 + s.lx * 3,
          y = 49 + s.ly * 3,
          hx = -s.lx * 0.13,
          hy = -s.ly * 0.13,
          T = T0 + s.a * 0.75
        p.in(50, 50, 90, 72)
        p.r(-1, -1, 2, 2, 0, sky)
        p.out()
        puff(p, x, y + R * (dark ? 0.12 : 0.5), R * 1.42, R * (dark ? 1.4 : 1.05), cast)
        p.in(x, y, 0, R)
        p.clip(clip)
        p.in(0, 0.3, 0, 1.45)
        p.c(0, 0, 1, base)
        p.out()
        // Three streams of colour turning through it, each stretched along its own path.
        S.forEach((q, i) => {
          const a = T * (i % 2 ? -0.8 : 1) + i * 2.1,
            d = 0.52 - s.press * 0.12
          puff(p, cos(a) * d + s.lx * 0.22, sin(a) * d + s.ly * 0.22, 1.2 * (0.75 + flow * 0.4), 0.66 * (1.3 - flow * 0.4), q, (a * 180) / PI + 62)
        })
        puff(p, s.lx * 0.34 + cos(T * 1.3) * 0.12, 0.12 + s.ly * 0.34, 0.72 + s.h * 0.12 + amp(s) * 0.3, 0.6 + s.h * 0.12 + amp(s) * 0.3, core)
        p.c(0, 0, 1, depth)
        puff(p, 0.2 - hx, 0.84 - hy, 0.72, 0.32, pool, -10)
        p.in(0.07 + hx * 0.4, 0.08 + hy * 0.4)
        p.c(0, 0, 1, band)
        p.out()
        p.alpha(gloss)
        puff(p, -0.3 + hx, -0.55 + hy, 0.56, 0.3, gleam, -28)
        p.alpha(gloss * 0.9)
        puff(p, -0.37 + hx, -0.63 + hy, 0.2, 0.1, gleam, -32)
        puff(p, 0.55 + hx, 0.6 + hy, 0.12, 0.06, gleam, -42)
        p.out()
      },
    }
  },
}

export const silk: PersonaStyle = {
  name: 'silk',
  art(g, c) {
    const n = g.num('folds', 3, 5, 1),
      blend = g.pick('blend', ['near', 'duo', 'wheel']),
      am = g.num('drape', 8, 20),
      angle = g.num('angle', 0, 180, 15),
      G = glow(c, blend).map((q) => {
        const [l, k, t] = lch(q),
          y = max(0, cos(t - 2)) ** 3
        return lab(min(0.92, l + 0.1 * y), k * (1 + 0.1 * y), t - 0.5 * y)
      }),
      P = Array.from({ length: n }, (_, i) => [g.raw('p', 0, TAU) + i * g.raw('q', 0.35, 1.1), g.raw('f', 0.6, 1.1) + i * 0.05])
    // Each fold has a lit edge, its own colour, and deepens before the next one covers it.
    // Yellow goes khaki when it darkens, so it leans to orange and stays light instead.
    const deep = ([l, k, t]: number[], d: number) => {
      const y = max(0, cos(t - 1.85)) ** 2
      return lab(l * (d + (1 - d) * 0.62 * y), k * (1.05 + 0.12 * y), t - (t > 1.1 ? 0.55 * y * (1 - d) * 3 : 0))
    }
    const F = Array.from({ length: n }, (_, i) => {
      const a = lch(G[i % 4]),
        b = lch(G[(i + 1) % 4])
      return linear([
        [0, lab(min(0.98, a[0] + 0.26), a[1] * 0.45, a[2])],
        [0.09, lab(min(0.94, a[0] + 0.13), a[1] * 0.85, a[2])],
        [0.34, G[i % 4]],
        [0.7, deep(b, 0.86)],
        [1, deep(b, 0.74)],
      ])
    })
    return {
      bg: G[0],
      draw(p, s) {
        p.in(50 + s.lx * 4, 50 + s.ly * 4, angle + s.lx * 6, 1.12 + s.h * 0.05 - s.press * 0.06)
        p.in(0, 0, 90, 75)
        p.r(
          -1,
          -1,
          2,
          2,
          0,
          linear([
            [0, G[3]],
            [1, G[2]],
          ]),
        )
        p.out()
        for (let i = 0; i < n; i++) {
          const y = -62 + ((i + 0.4) * 118) / n,
            pts = [],
            [ph, fr] = P[i]
          for (let k = 0; k <= 34; k++) {
            const u = k / 34
            pts.push(-78 + u * 156, y + sin(u * fr * 5 + ph + s.a * 0.9 * (0.7 + i * 0.12)) * am * (1 + s.h * 0.35 + amp(s) * 0.7))
          }
          const H2 = 118 / n + am * 1.5
          p.in(0, 0)
          const q = [...pts, 78, y + H2 * 2, -78, y + H2 * 2]
          p.in(0, y - am + H2 / 2, 90, H2 / 2, 80)
          const u = []
          for (let k = 0; k < q.length; k += 2) u.push(((q[k + 1] - (y - am)) / H2) * 2 - 1, -q[k] / 80)
          p.g(
            u.map((v, k) => v),
            true,
            false,
            F[i],
          )
          p.out()
          p.out()
        }
        p.out()
      },
    }
  },
}

export const bubble: PersonaStyle = {
  name: 'bubble',
  art(g, c) {
    const n = g.num('bubbles', 1, 3, 1),
      blend = g.pick('blend', ['wheel', 'duo', 'near']),
      size = g.num('size', 0.9, 1.12),
      gloss = g.num('gloss', 0.55, 1),
      ground = g.pick('ground', ['light', 'colour']),
      G = glow(c, blend),
      H0 = lch(c[1])[2],
      H = cos(H0 - 1.65) > 0.35 ? H0 + (H0 < 1.8 ? 2.7 : 0.9) : H0
    const top = ground === 'light' ? lab(0.985, 0.012, H) : lab(0.95, 0.05, H),
      low = ground === 'light' ? lab(0.92, 0.045, H + 0.5) : lab(0.84, 0.09, H + 0.5),
      sky = linear([
        [0, top],
        [1, low],
      ]),
      shade = soft(lab(0.4, 0.12, H), 0.34),
      clip = 'M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z'
    // Soap film: clear in the middle, the colour pooling toward the edge and turning as it goes.
    const at = (i: number, dL: number, k: number) => {
      const [L, C, h] = lch(G[i % 4])
      return lab(min(0.97, L + dL), C * k, h)
    }
    const skin = [0, 1, 2, 3].map((i) => [
      radial([
        [0, at(i, 0.26, 0.7) + '66'],
        [0.42, at(i, 0.18, 0.85) + '73'],
        [0.7, at(i, 0.09, 1) + 'b3'],
        [0.9, at(i, 0.0, 1.05) + 'e6'],
        [1, at(i, -0.06, 1.1) + 'f2'],
      ]),
      soft(at(i + 1, 0.06, 1.15), 0.95),
      soft(at(i + 2, 0.12, 1.05), 0.9),
      radial([
        [0, at(i, 0, 1) + '00'],
        [0.84, at(i, 0, 1) + '00'],
        [0.96, at(i, -0.05, 1.1) + '80'],
        [1, at(i, -0.1, 1.1) + 'c0'],
      ]),
    ])
    const a0 = g.raw('o', 0, TAU),
      R0 = (n === 1 ? 36 : [0, 0, 33, 32, 31][n]) * size,
      L = [[0, 0, R0, 0]]
    // The others nestle against the big one, each smaller, well apart from each other.
    for (let i = 1; i < n; i++) {
      const a = a0 + [0, 0, 2.7, 4.4][i],
        r = R0 * [0, 0.58, 0.38, 0.27][i] * g.raw('r' + i, 0.92, 1.1),
        d = R0 + r * [0, 0.1, 0.35, 0.75][i]
      L.push([cos(a) * d, sin(a) * d, r, i])
    }
    // The circle that holds them all, so none is cut by a round frame.
    let mx = 0,
      my = 0
    const far = () =>
      L.reduce<[number, number[]]>(
        (m, q) => {
          const d = hypot(q[0] - mx, q[1] - my) + q[2]
          return d > m[0] ? [d, q] : m
        },
        [0, L[0]],
      )
    for (let k = 0; k < 60; k++) {
      const q = far()[1],
        d = hypot(q[0] - mx, q[1] - my) || 1,
        e = 3 / (k + 2)
      mx += ((q[0] - mx) / d) * e
      my += ((q[1] - my) / d) * e
    }
    const fit = min(1.12, 43 / far()[0])
    L.sort((p, q) => p[2] - q[2])
    return {
      bg: low,
      draw(p, s) {
        p.in(50, 50, 90, 72)
        p.r(-1, -1, 2, 2, 0, sky)
        p.out()
        L.forEach(([x, y, r, i]) => {
          const v = 1 + i * 0.35,
            R = r * fit * (1 + s.h * 0.05 + amp(s) * 0.1 * (i % 2 ? -0.6 : 1) - s.press * 0.1),
            X = 50 + (x - mx) * fit + s.lx * 4 * v + sin(s.a * 0.9 * v + i * 2) * 2.2,
            Y = 50 + (y - my) * fit + s.ly * 4 * v + cos(s.a * 0.8 * v + i * 2) * 2.2,
            [body, one, two, rim] = skin[i]
          puff(p, X + R * 0.08, Y + R * 0.42, R * 1.3, R * 1.12, shade)
          p.in(X, Y, 0, R)
          p.clip(clip)
          const T = s.a * 0.5 + i * 1.7 + a0,
            hx = -s.lx * 0.14,
            hy = -s.ly * 0.14
          p.in(hx * 0.6, hy * 0.6, 0, 1.02 + hypot(hx, hy) * 0.6)
          p.c(0, 0, 1, body)
          p.out()
          puff(p, cos(T) * 0.95, sin(T) * 0.95, 0.95, 0.7, one, (T * 180) / PI + 90)
          puff(p, cos(T + 2.4) * 0.98, sin(T + 2.4) * 0.98, 0.85, 0.6, two, ((T + 2.4) * 180) / PI + 90)
          p.c(0, 0, 1, rim)
          // Two soft reflections: the window above, its echo below.
          p.alpha(gloss)
          puff(p, -0.36 + hx, -0.5 + hy, 0.46, 0.25, gleam, -36)
          puff(p, 0.46 - hx * 0.5, 0.58 - hy * 0.5, 0.26, 0.11, gleam, -38)
          p.alpha(1)
          p.out()
        })
      },
    }
  },
}

export const halo: PersonaStyle = {
  name: 'halo',
  art(g, c) {
    const n = g.num('strands', 2, 4, 1),
      blend = g.pick('blend', ['wheel', 'duo', 'near']),
      w = g.num('width', 4.5, 10),
      R = g.num('radius', 23, 34),
      sway = g.num('sway', 0.2, 1.8),
      light = g.num('glow', 0.5, 1),
      ground = g.pick('ground', ['dark', 'light', 'colour']),
      dark = ground === 'dark',
      G = glow(c, blend),
      [hi, lo] = dark ? groundOf(c, 'night') : groundOf(c, ground),
      H = lch(c[1])[2]
    const sky = radial([
        [0, dark ? hi : W],
        [1, lo],
      ]),
      t0 = g.raw('t', 0, 360),
      K = Array.from({ length: n }, (_, i) => ({
        k: 2 + ((i + floor(g.raw('k', 0, 2))) % 3),
        p: g.raw('p' + i, 0, TAU),
        v: (0.7 + i * 0.22) * (i % 2 ? -1 : 1),
        z: 1 - i * 0.045,
      }))
    // Colour runs round a strand because the strand turns across one long gradient.
    const ink = K.map((_, i) => {
        const a = lch(G[i % 4]),
          b = lch(G[(i + 1) % 4]),
          d = lch(G[(i + 2) % 4]),
          q = dark ? 0.03 : -0.05
        return linear([
          [0.04, lab(min(0.92, a[0] + q), a[1], a[2])],
          [0.5, lab(min(0.94, b[0] + q), b[1], b[2])],
          [0.96, lab(min(0.92, d[0] + q), d[1], d[2])],
        ])
      }),
      fire = linear([
        [0, W + '00'],
        [0.3, W + 'f2'],
        [0.62, W + '66'],
        [1, W + '00'],
      ]),
      heart = soft(G[0], dark ? 0.32 : 0.28),
      heart2 = soft(G[1], dark ? 0.26 : 0.24)
    // Wide and faint to narrow and bright: light, without a blur filter.
    const bloomOf = (col: string) =>
        radial(
          [
            [0, 0],
            [0.34, 0],
            [0.48, 0.1],
            [0.58, 0.3],
            [0.65, 0.5],
            [0.72, 0.3],
            [0.82, 0.11],
            [0.92, 0.03],
            [1, 0],
          ].map(([o, k]): [number, string] => [o, col + hx(k * light * (dark ? 1 : 0.8))]),
        ),
      air = [0, 1, 2].map((i) => bloomOf(G[i]))
    const LAYERS = [
      [1.75, 0.13],
      [1.25, 0.26],
      [0.85, 0.85],
    ]
    return {
      bg: lo,
      draw(p, s) {
        const A = amp(s),
          x = 50 + s.lx * 3.5,
          y = 50 + s.ly * 3.5,
          S = R * (1 + s.h * 0.05 + A * 0.07 - s.press * 0.12),
          to = atan2(s.ly, s.lx),
          pull = hypot(s.lx, s.ly)
        p.in(50, 50, 0, 74)
        p.c(0, 0, 1, sky)
        p.out()
        puff(p, x + cos(s.a) * 9, y + sin(s.a) * 9, S * 1.25, S * 1.25, heart)
        puff(p, x - cos(s.a) * 11, y - sin(s.a) * 11, S * 1.05, S * 1.05, heart2)
        air.forEach((q, i) => {
          const a = s.a * 0.6 + (i * TAU) / 3 + t0
          puff(p, x + cos(a) * S * 0.13, y + sin(a) * S * 0.13, S / 0.65, S / 0.65, q)
        })
        const rings = K.map((q, i): [number[], number] => {
          const turn = ((t0 + i * 71 + s.a * 34 * q.v) * PI) / 180,
            pts = []
          for (let m = 0; m < 28; m++) {
            const th = (m / 28) * TAU,
              r =
                q.z *
                (1 +
                  sway * (0.055 + s.h * 0.035 + A * 0.07) * sin(q.k * th + q.p + s.a * 1.5 * q.v) +
                  A * 0.035 * sin(7 * th + s.t * 11) +
                  0.1 * s.h * pull * max(0, cos(th + turn - to)) ** 2)
            pts.push(cos(th) * r, sin(th) * r)
          }
          return [pts, (turn * 180) / PI]
        })
        for (const [k, al] of LAYERS)
          rings.forEach(([pts, turn], i) => {
            p.in(x, y, turn, S)
            p.alpha(k < 1 ? al * (0.8 + 0.2 * light) : al * light * (dark ? 1.25 : 1))
            p.g(pts, true, true, null, ink[i], (w * k * (1 + A * 0.25)) / S)
            p.out()
          })
        rings.forEach(([pts, turn], i) => {
          p.in(x, y, turn, S)
          p.alpha(dark ? 0.8 : 0.75)
          p.g(pts, true, true, null, fire, (w * 0.17) / S)
          p.out()
        })
      },
    }
  },
}
