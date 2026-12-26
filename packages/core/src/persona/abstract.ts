// Bloom, orbit and waves: flowers, planets and hills.
import { f, h, radial, amp, groundOf, TAU, type PersonaStyle } from './kit'

const { sin, cos, max, min } = Math
const PET: Record<string, string> = {
  round: 'M0 0C-17 -8 -15 -36 0 -37C15 -36 17 -8 0 0Z',
  long: 'M0 0C-9 -12 -10 -40 0 -43C10 -40 9 -12 0 0Z',
  leaf: 'M0 0C-17 -13 -10 -30 0 -43C10 -30 17 -13 0 0Z',
}
export const bloom: PersonaStyle = {
  name: 'bloom',
  art(g, c) {
    const many = g.num('petals', 5, 14, 1),
      k = g.pick('petal', Object.keys(PET)),
      n = k === 'round' ? min(many, 8) : many,
      lay = g.num('layers', 1, 3, 1),
      mid = g.pick('centre', ['seeds', 'plain', 'ring']),
      turn = g.raw('turn', 0, 60)
    return {
      bg: c[0],
      draw(p, s) {
        const A = amp(s)
        p.in(50 + s.lx * 3, 50 + s.ly * 3, s.a * 14, 1 - s.press * 0.12)
        for (let r = 0; r < lay; r++) {
          const z = 1 - r * 0.21,
            col = c[lay === 1 ? 1 : [2, 1, 4][r]]
          for (let i = 0; i < n; i++) {
            const o = min(1.16, (s.state === 'asleep' ? 0.45 : 0.86) + s.h * 0.2 + A * 0.2 + max(0, sin(s.t * 2 - i * 0.8 + r)) * 0.05 * s.h)
            p.in(0, 0, turn + (i * 360) / n + (r % 2 ? 180 / n : 0) + s.hv * 3 * (r % 2 ? -1 : 1), z * (0.7 + o * 0.3), z * o)
            p.d(PET[k], col)
            p.out()
          }
        }
        p.in(s.lx * 3.4, s.ly * 3.4, 0, 1 + s.h * 0.12 + A * 0.2)
        if (mid === 'ring') {
          p.c(0, 0, 6.5, c[3])
          for (let i = 0; i < 10; i++) p.c(cos(i * 0.6283) * 10.5, sin(i * 0.6283) * 10.5, 1.7, c[3])
        } else p.c(0, 0, 10, c[3])
        if (mid === 'seeds') for (let i = 0; i < 7; i++) p.c(cos(i * 0.9) * 5.6, sin(i * 0.9) * 5.6, 1.5, c[4])
        p.out()
        p.out()
      },
    }
  },
}

export const orbit: PersonaStyle = {
  name: 'orbit',
  art(g, c) {
    const r = g.num('planet', 16, 24),
      n = g.num('moons', 0, 3, 1),
      ring = g.pick('ring', ['one', 'one', 'none']),
      land = g.pick('surface', ['bands', 'craters', 'caps', 'swirl']),
      tilt = g.num('tilt', -35, 35),
      S = Array.from({ length: 10 }, (_, i) => [g.raw('x' + i, 4, 96), g.raw('y' + i, 4, 96), g.raw('r' + i, 0.7, 1.7)]),
      clip = `M${f(-r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(r * 2)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-r * 2)} 0Z`
    const [hi, night] = groundOf(c, 'night'),
      sky = radial([
        [0, hi],
        [1, night],
      ])
    g.knobs.ring.list = ['one', 'none']
    return {
      bg: night,
      draw(p, s) {
        p.in(50, 50, 0, 72)
        p.c(0, 0, 1, sky)
        p.out()
        for (const [x, y, q] of S) p.c(x - s.lx * 2, y - s.ly * 2, q, c[4])
        p.in(50 + s.lx * 2.5, 50 + s.ly * 2.5, tilt + s.lx * 12, 1 + s.h * 0.06 + amp(s) * 0.08 - s.press * 0.1)
        const M = Array.from({ length: n }, (_, i): [number, number, number, string] => {
            const a = s.a * (1.5 - i * 0.22) + i * 2.4,
              d = r + 17 + i * 3.5
            return [cos(a) * d, sin(a) * d * (0.62 + i * 0.12), [5, 3.6, 4.2, 3, 3.6][i], c[[4, 2, 4, 2, 4][i]]]
          }),
          half = (up: boolean) => {
            for (let k = 0; k < (ring === 'none' ? 0 : 1); k++) {
              const R = r + 12 + k * 6
              p.d(`M${f(-R)} 0A${f(R)} ${f(R * 0.3)} 0 0 ${up ? 1 : 0} ${f(R)} 0`, null, c[k ? 4 : 2], k ? 2 : 4.5)
            }
          }
        for (const m of M) if (m[1] < 0) p.c(...m)
        half(true)
        p.c(0, 0, r, c[1])
        p.in(0, 0)
        p.clip(clip)
        const o = sin(s.a * 0.9) * 13
        if (land === 'bands') [-0.5, -0.04, 0.38].forEach((y, i) => p.r(-60, y * r, 120, [6, 4, 8][i] * (r / 24), 0, c[i % 2 ? 4 : 2]))
        if (land === 'craters')
          [
            [-9, -7, 6],
            [8, 5, 8],
            [-6, 13, 4],
            [22, -9, 6],
            [34, 9, 7],
            [-24, 8, 6],
          ].forEach(([x, y, q]) => p.c(x + o, y, q, c[2]))
        if (land === 'caps') {
          p.e(0, -r, r, r * 0.38, c[4])
          p.e(0, r, r, r * 0.3, c[4])
        }
        if (land === 'swirl') {
          const pts = []
          for (let k = 0; k <= 12; k++) pts.push(-40 + k * 6.7, sin(k * 1.1 + s.a) * 5 - 4)
          for (let k = 12; k >= 0; k--) pts.push(-40 + k * 6.7, sin(k * 1.1 + s.a) * 5 + 6)
          p.g(pts, true, true, c[2])
        }
        p.out()
        half(false)
        for (const m of M) if (m[1] >= 0) p.c(...m)
        p.out()
      },
    }
  },
}

export const waves: PersonaStyle = {
  name: 'waves',
  art(g, c) {
    const n = g.num('layers', 3, 6, 1),
      am = g.num('swell', 2, 9),
      sun = g.pick('sky', ['sun', 'moon', 'none']),
      fr = g.num('repeat', 1, 3, 1),
      sx = g.raw('sx', 26, 74),
      P = Array.from({ length: n }, (_, i) => g.raw('p', 0, 6) + i * g.raw('q', 0.9, 2.1)),
      cols = [c[2], c[1], c[3], c[1], c[2], c[3]]
    return {
      bg: c[0],
      draw(p, s) {
        if (sun !== 'none') {
          p.c(sx + s.lx * 5, 30 + s.ly * 5 - s.h * 5, 13 + amp(s) * 3, c[4])
          if (sun === 'moon') p.c(sx + 6 + s.lx * 6, 26 + s.ly * 5 - s.h * 5, 11, c[0])
        }
        for (let i = 0; i < n; i++) {
          const y = 42 + (i * 52) / n,
            pts = [-14, 116]
          for (let k = 0; k <= 16; k++) {
            const u = k / 16
            pts.push(-8 + u * 116, y + sin(u * fr * TAU + P[i] + s.a * (1.4 + i * 0.2) * 1) * am * (1 + s.h * 0.6 + amp(s) * 0.9) + s.ly * i + s.press * 4)
          }
          pts.push(114, 116)
          p.g(pts, true, true, cols[i])
        }
      },
    }
  },
}
