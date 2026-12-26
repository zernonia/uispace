// Pals: little characters in glasses, hats and headphones. The most ways to look different.
import { f, h, type Pen, type PersonaStyle, type Pose } from './kit'

const { sin, cos, abs, max, min, PI } = Math
const BODY: Record<string, [path: string, top: number, ex: number, ey: number, face: number]> = {
  round: ['M14 130V60a36 36 0 0 1 72 0V130Z', 24, 25, 33, 58],
  block: ['M15 130V48Q15 27 37 27H63Q85 27 85 48V130Z', 27, 26, 31, 56],
  egg: ['M17 130C13 62 28 18 50 18S87 62 83 130Z', 18, 21, 30, 57],
  wide: ['M7 130C7 62 26 35 50 35S93 62 93 130Z', 35, 27, 42, 66],
  bean: ['M18 130C8 70 20 24 46 23C76 22 92 48 82 130Z', 23, 23, 31, 56],
  drop: ['M50 12C57 30 87 38 87 74V130H13V74C13 38 43 30 50 12Z', 13, 27, 42, 64],
  heart: ['M14 130V48C14 22 43 20 50 37C57 20 86 22 86 48V130Z', 34, 28, 27, 57],
  cloud: ['M12 130V72C2 56 16 42 28 45C27 24 55 18 64 32C82 27 94 44 85 58C93 68 90 82 88 130Z', 24, 26, 38, 62],
}
const EYES: Record<string, number[]> = {
  dot: [4.6, 4.6, 0, 1],
  tall: [4, 6.6, 0, 1],
  bead: [3.2, 3.2, 0, 1],
  white: [8.4, 8.4, 4.4, 1],
  big: [11, 11, 6, 1.1],
  sleepy: [8.4, 8.4, 4.6, 1],
  mono: [14, 14, 7, 0],
  wide: [9.5, 7, 4.2, 1.15],
}
const MOUTH: Record<string, number[]> = { smile: [8, 5], grin: [10, 7], small: [4, 2.6], flat: [7, 0.4], cat: [7, 4], tooth: [8, 4.5], beak: [7, 5] }
const HIGH: Record<string, number> = { antenna: 21, sprout: 20, bunny: 30, twin: 16, beanie: 22, crown: 18, mohawk: 14, horns: 8, cat: 10 }
const star = (r: number, q: number, n = 5) => {
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const a = (i * PI) / n - PI / 2,
      k = i % 2 ? q : r
    d += `${i ? 'L' : 'M'}${f(cos(a) * k)} ${f(sin(a) * k)}`
  }
  return d + 'Z'
}
const WEAR = ['none', 'round', 'square', 'shades', 'star', 'goggles', 'monocle', 'cat eye'] as const
const STAR = /* @__PURE__ */ star(12.5, 6.4)
export const pals: PersonaStyle = {
  name: 'pals',
  art(g, c) {
    const body = g.pick('body', Object.keys(BODY)),
      top = g.pick('top', ['none', 'bear', 'cat', 'bunny', 'antenna', 'twin', 'horns', 'sprout', 'mohawk', 'beanie', 'crown']),
      skin = g.pick('skin', ['plain', 'muzzle', 'cheeks', 'mask', 'freckles', 'patch', 'spots', 'stripes'])
    const eyes = g.pick('eyes', Object.keys(EYES)),
      wear = g.pick('glasses', ['none', 'none', 'none', 'round', 'square', 'shades', 'star', 'goggles', 'monocle', 'cat eye'], WEAR),
      mouth = g.pick('mouth', Object.keys(MOUTH)),
      extra = g.pick('extra', ['none', 'none', 'none', 'none', 'bow tie', 'headphones'], ['none', 'bow tie', 'headphones']),
      temper = g.pick('temper', ['curious', 'shy', 'jumpy', 'sleepy', 'cool'])
    const size = g.num('size', 0.85, 1.1),
      gapK = g.num('eye gap', 0.75, 1.3),
      eyeK = g.num('eye size', 0.8, 1.25)
    const [d, ty, ex, ey, fy] = BODY[body]
    let [rx, ry, pr, spread] = EYES[eyes]
    rx *= eyeK
    ry *= eyeK
    pr *= eyeK
    const gap = spread ? 12.6 * spread * gapK : 0,
      wearR = max(rx, ry, 7) + 3,
      eyeAt = spread ? [-1, 1] : [0],
      down = max(0, 9 - (ty - (HIGH[top] ?? 0)) * size - (1 - size) * 50)
    const lidIdle = eyes === 'sleepy' || temper === 'sleepy' ? 0.5 : 0,
      [mw, mk] = MOUTH[mouth],
      my = fy + (spread ? max(12, ry + (wear === 'none' ? 6 : 8)) : ry + 7),
      ph = g.raw('ph', 0, 6)
    const ear = (p: Pen, k: number, x: number, y: number, fn: () => void) => {
      p.in(0, 0, k, 1, 1, x, y)
      fn()
      p.out()
    }
    const tops = (p: Pen, s: Pose, sw: number) => {
      const R = (sgn: number) => sgn * (s.hv * 4 + sw) - s.lv * 9,
        two = (x: number, y: number, fn: (q: number) => void) => {
          for (const q of [-1, 1]) ear(p, R(q), 50 + q * x, y, () => fn(q))
        },
        one = (fn: () => void) => ear(p, R(1), 50, ty + 5, fn),
        l = (d: string, col: string, w = 3) => p.d(d, null, col, w)
      if (top === 'bear')
        two(ex - 6, ey + 8, (q) => {
          p.c(50 + q * ex, ey, 11, c[1])
          p.c(50 + q * ex, ey, 5.5, c[2])
        })
      if (top === 'cat')
        two(ex - 8, ey + 9, (q) => {
          p.d(`M${50 + q * (ex - 13)} ${ey + 1}L${50 + q * (ex + 4)} ${ey - 21}Q${50 + q * (ex + 12)} ${ey - 6} ${50 + q * (ex + 11)} ${ey + 14}Z`, c[1], c[1], 3)
          p.d(`M${50 + q * (ex - 5)} ${ey - 2}L${50 + q * (ex + 3.5)} ${ey - 13}L${50 + q * (ex + 7)} ${ey + 4}Z`, c[2])
        })
      if (top === 'bunny')
        two(12, ty + 8, (q) => {
          p.e(50 + q * 13, ty - 9, 7.5, 20, c[1])
          p.e(50 + q * 13, ty - 8, 3.3, 13, c[2])
        })
      if (top === 'antenna')
        one(() => {
          l(`M50 ${ty + 4}V${ty - 11}`, c[3])
          p.c(50, ty - 14, 5.5, c[4])
        })
      if (top === 'twin')
        two(10, ty + 7, (q) => {
          l(`M${50 + q * 11} ${ty + 7}Q${50 + q * 12} ${ty - 4} ${50 + q * 20} ${ty - 9}`, c[3])
          p.c(50 + q * 21, ty - 10, 4.5, c[2])
        })
      if (top === 'horns')
        two(ex - 6, ey + 6, (q) =>
          p.d(
            `M${50 + q * (ex - 9)} ${ey + 1}Q${50 + q * (ex - 2)} ${ey - 6} ${50 + q * (ex - 1)} ${ey - 17}Q${50 + q * (ex + 11)} ${ey - 6} ${50 + q * (ex + 6)} ${ey + 9}Z`,
            c[4],
          ),
        )
      if (top === 'sprout')
        one(() => {
          l(`M50 ${ty + 4}V${ty - 7}`, c[3], 2.8)
          p.d(`M50 ${ty - 6}C40 ${ty - 5} 34 ${ty - 11} 34 ${ty - 18}C44 ${ty - 19} 50 ${ty - 14} 50 ${ty - 6}Z`, c[2])
          p.d(`M50 ${ty - 6}C59 ${ty - 6} 64 ${ty - 11} 64 ${ty - 17}C55 ${ty - 17} 50 ${ty - 13} 50 ${ty - 6}Z`, c[4])
        })
      if (top === 'mohawk')
        one(() =>
          [-14, -5, 5, 14].forEach((q, i) => {
            p.in(0, 0, q * 1.8, 1, 1, 50 + q, ty + 6)
            p.e(50 + q, ty - 1 + abs(q) * 0.35, 6, [9, 13, 12, 8][i], c[3])
            p.out()
          }),
        )
      if (top === 'crown')
        one(() => {
          const y = min(ty, 26) + 7
          p.d(`M34 ${y}L31 ${y - 19}L41 ${y - 11}L50 ${y - 23}L59 ${y - 11}L69 ${y - 19}L66 ${y}Q50 ${y + 5} 34 ${y}Z`, c[4], c[4], 2)
          p.c(50, y - 7, 2.6, c[1])
        })
      if (top === 'beanie') {
        const w = ex * 0.86,
          b = min(ty, 26) + 12
        p.c(50, b - 27, 6, c[2])
        p.d(`M${50 - w} ${b}C${50 - w} ${b - 32} ${50 + w} ${b - 32} ${50 + w} ${b}Z`, c[4])
        p.r(50 - w - 3, b - 4, w * 2 + 6, 9, 4.5, c[3])
      }
    }
    const SK: Partial<Record<string, (p: Pen) => void>> = {
      muzzle: (p) => p.e(50, fy + 15, 19, 14, c[2]),
      cheeks: (p) => {
        p.e(27, fy + 10, 6, 4.2, c[2])
        p.e(73, fy + 10, 6, 4.2, c[2])
      },
      mask: (p) => p.r(50 - gap - rx - 5, fy - ry - 5, (gap + rx + 5) * 2, ry * 2 + 10, ry + 5, c[2]),
      freckles: (p) => {
        for (const q of [-1, 1])
          for (const [a, b] of [
            [20, 8],
            [15, 12],
            [22, 14],
          ])
            p.c(50 + q * a, fy + b, 1.5, c[3])
      },
      patch: (p) => p.e(50 + (gap || 15), fy, rx + 6, ry + 7, c[2]),
    }
    return {
      face: true,
      pop: true,
      bg: c[0],
      draw(p, s) {
        const st = s.state,
          hov = s.h
        let { lx, ly } = s,
          hop = 0,
          sink = 0,
          lean = 1,
          tilt = lx * 3
        if (temper === 'shy') {
          lx *= 1 - 2 * hov
          ly = ly * (1 - hov) + hov * 0.7
          sink = hov * 9
          tilt = lx * 5
        }
        if (temper === 'curious') {
          lean = 1 + hov * 0.09
          tilt += hov * 6 * (lx >= 0 ? 1 : -1)
        }
        if (temper === 'jumpy') hop = hov * abs(sin(s.t * 7.5)) * 9
        if (temper === 'cool') tilt -= hov * 7
        if (st === 'thinking') {
          lx = 0.55 + sin(s.t * 0.9) * 0.18
          ly = -0.95
          tilt = 5
        }
        if (st === 'talking') {
          hop += s.level * 1.6
          tilt += sin(s.t * 2.3) * 2.4
        }
        if (st === 'happy') hop += abs(sin(s.t * 6)) * 7
        if (st === 'asleep') {
          lx = 0
          ly = 0.6
          sink += 4 + sin(s.t * 1.5) * 1.4
          tilt = 7
        }
        if (st === 'oops') tilt += sin(s.t * 26) * 3 * s.fresh
        const sq = 1 - s.press * 0.13 - s.sv * 0.04,
          sw = hop * 0.9 + (st === 'oops' ? -12 : 0) + sink * 1.6
        p.in(lx * 1.6, down + sink - hop, tilt, size * lean * (2 - sq), size * lean * sq, 50, 104)
        const T = () => {
          p.in(-lx * 1.8, -ly * 1.2)
          tops(p, s, sw)
          p.out()
        }
        if (top !== 'beanie') T()
        if (extra === 'headphones') p.a(50, fy - 6, ex + 11, PI * 1.02, PI * 1.98, c[3], 5)
        p.d(d, c[1])
        if (skin === 'spots' || skin === 'stripes') {
          p.in(0, 0)
          p.clip(d)
          if (skin === 'spots')
            [
              [24, 40, 6],
              [74, 33, 7],
              [84, 62, 5],
              [18, 70, 6],
              [30, 92, 7],
              [72, 90, 8],
              [50, 30, 4],
            ].forEach(([x, y, r]) => p.c(x, y, r, c[2]))
          else for (let i = 0; i < 4; i++) p.r(0, 26 + i * 21, 100, 9, 0, c[2])
          p.out()
        }
        if (extra === 'bow tie') {
          p.d('M50 92L36 85V99ZM50 92L64 85V99Z', c[4], c[4], 2)
          p.c(50, 92, 3.6, c[3])
        }
        if (extra === 'headphones') for (const q of [-1, 1]) p.r(50 + q * (ex + 10) - 6, fy - 11, 12, 22, 5, c[4])
        p.in(lx * 5.4, ly * 4.2)
        SK[skin]?.(p)
        const shut = st === 'asleep',
          arc = st === 'happy' || s.press > 0.5,
          wide = st === 'oops' ? 1.14 : 1
        eyeAt.forEach((q, i) => {
          const wink = temper === 'cool' && i === 0 ? hov : 0,
            open = max(0.06, 1 - max(s.blink, wink * 0.92)) * wide
          p.in(50 + q * gap, fy)
          if (shut) p.d('M-6 -1Q0 5 6 -1', null, c[3], 3.2)
          else if (arc || wink > 0.7) p.d('M-6 2Q0 -7 6 2', null, c[3], 3.4)
          else {
            p.in(0, 0, 0, wide, open)
            if (pr) {
              p.e(0, 0, rx, ry, '#fff')
              const px = lx * (rx - pr) * 0.72,
                py = ly * (ry - pr) * 0.72,
                r = pr * (1 + hov * 0.07)
              p.c(px, py, r, c[3])
              p.c(px + pr * 0.35, py - pr * 0.35, pr * 0.3, '#fff')
              const lid = max(0, lidIdle * (1 - (temper === 'sleepy' ? hov : 0)) + (st === 'thinking' ? 0.12 : 0))
              if (lid > 0.01) {
                const y = -ry + ry * 2 * lid,
                  w = rx * Math.sqrt(max(0, 1 - (y / ry) ** 2))
                p.d(
                  `M${f(-w)} ${f(y)}A${f(rx)} ${f(ry)} 0 0 1 ${f(w)} ${f(y)}Z`,
                  skin === 'mask' || (skin === 'patch' && i) ? c[2] : c[1],
                  skin === 'mask' || (skin === 'patch' && i) ? c[2] : c[1],
                  1,
                )
              }
            } else {
              p.e(0, 0, rx, ry, c[3])
              p.c(rx * 0.32, -ry * 0.4, rx * 0.3, '#fff')
            }
            p.out()
          }
          p.out()
        })
        if (wear !== 'none') {
          const R = wearR,
            slip = temper === 'cool' ? hov * 5 : 0
          p.in(0, slip)
          const at = wear === 'monocle' ? [eyeAt.at(-1)!] : eyeAt,
            dark = wear === 'shades'
          if (at.length > 1 && wear !== 'goggles') p.d(`M${f(50 - gap + R - 1)} ${fy}Q50 ${fy - 4} ${f(50 + gap - R + 1)} ${fy}`, null, c[3], 2.6)
          if (wear === 'goggles') {
            p.r(50 - gap - R - 2, fy - R, (gap + R + 2) * 2, R * 2, R, null)
            p.d(
              `M${f(50 - gap)} ${f(fy - R)}H${f(50 + gap)}A${f(R)} ${f(R)} 0 0 1 ${f(50 + gap)} ${f(fy + R)}H${f(50 - gap)}A${f(R)} ${f(R)} 0 0 1 ${f(50 - gap)} ${f(fy - R)}Z`,
              null,
              c[4],
              4.5,
            )
          } else
            for (const q of at) {
              p.in(50 + q * gap, fy)
              const k = R / 10.5
              if (wear === 'star') {
                p.in(0, 0, 0, k * 1.12)
                p.d(STAR, null, c[4], 3.4)
                p.out()
              } else if (wear === 'square' || dark) {
                const w = R * 1.06
                p.d(
                  `M${f(-w)} ${f(-R * 0.72)}H${f(w)}V${f(R * 0.3)}Q${f(w)} ${f(R * 0.8)} ${f(w * 0.5)} ${f(R * 0.8)}H${f(-w * 0.5)}Q${f(-w)} ${f(R * 0.8)} ${f(-w)} ${f(R * 0.3)}Z`,
                  dark ? c[3] : null,
                  c[3],
                  2.6,
                )
                if (dark) p.d(`M${f(-w * 0.55)} ${f(-R * 0.4)}L${f(-w * 0.2)} ${f(-R * 0.4)}`, null, c[4], 2.4)
              } else if (wear === 'cat eye')
                p.d(
                  `M${f(-R)} ${f(-R * 0.5)}Q0 ${f(-R * 0.9)} ${f(R)} ${f(-R * 0.5)}L${f(q < 0 ? -R * 1.35 : R * 1.35)} ${f(-R * 0.95)}M${f(-R)} ${f(-R * 0.5)}Q${f(-R)} ${f(R * 0.8)} 0 ${f(R * 0.8)}Q${f(R)} ${f(R * 0.8)} ${f(R)} ${f(-R * 0.5)}`,
                  null,
                  c[3],
                  2.6,
                )
              else {
                p.c(0, 0, R, null, c[3], 2.6)
                if (wear === 'monocle') p.d(`M${f(R * 0.7)} ${f(R * 0.7)}Q${f(R + 4)} 20 ${f(R)} 34`, null, c[3], 1.4)
              }
              p.out()
            }
          p.out()
        }
        const open = max(st === 'talking' ? s.level : st === 'happy' ? 0.75 : st === 'oops' ? 0.35 : temper === 'jumpy' ? hov * 0.6 : 0, s.press * 0.7),
          w = mw * (st === 'thinking' ? 0.5 : st === 'happy' ? 1.15 : st === 'oops' ? 0.6 : 1 + hov * 0.12),
          k = st === 'oops' ? -2 : st === 'thinking' ? 0.6 : mk + hov * 1.6,
          o = open * 11
        p.in(50, my)
        if (mouth === 'beak') {
          p.d(`M${f(-w)} ${f(-o * 0.25)}Q0 -5 ${f(w)} ${f(-o * 0.25)}L0 ${f(6 - o * 0.1)}Z`, c[4], c[3], 2.6)
          if (o > 1) p.d(`M${f(-w * 0.6)} ${f(1 + o * 0.5)}Q0 ${f(4 + o)} ${f(w * 0.6)} ${f(1 + o * 0.5)}`, null, c[3], 2.6)
        } else if (o < 0.9)
          p.d(mouth === 'cat' ? `M${f(-w)} 0Q${f(-w / 2)} ${f(k + 2)} 0 0Q${f(w / 2)} ${f(k + 2)} ${f(w)} 0` : `M${f(-w)} 0Q0 ${f(k * 1.5)} ${f(w)} 0`, null, c[3], 3)
        else p.d(`M${f(-w)} 0Q0 ${f(k * 0.5)} ${f(w)} 0Q${f(w * 0.75)} ${f(k + o)} 0 ${f(k + o)}Q${f(-w * 0.75)} ${f(k + o)} ${f(-w)} 0Z`, c[3], c[3], 3)
        if (mouth === 'tooth') p.r(1, mk * 0.42, 4, 4.4, 1.2, '#fff')
        p.out()
        p.out()
        if (top === 'beanie') T()
        p.out()
        if (st === 'thinking') for (let i = 0; i < 3; i++) p.c([64, 74, 82][i], [15, 20, 28][i] - max(0, sin(s.t * 5 - i * 0.9)) * 5, 3.6, c[1], c[0], 1)
        if (st === 'asleep') {
          p.in(0, 0)
          p.alpha(0.6 + sin(s.t * 1.5) * 0.4)
          p.d('M66 19h8l-8 9h8', null, c[1], 3)
          p.d('M79 27h5.500l-5.500 6.500h5.500', null, c[1], 2.4)
          p.out()
        }
      },
    }
  },
}
