// Pixels: a small creature on a grid, the same on both sides. The pointer sinks the squares under it.
import { h, soft, type PersonaStyle } from './kit'

const { sin, abs, max, hypot, floor } = Math
export const pixels: PersonaStyle = {
  name: 'pixels',
  art(g, c) {
    const N = g.num('grid', 6, 8, 2),
      S = 100 / (N + 2),
      full = g.num('fill', 0.7, 1),
      shape = g.pick('pixel', ['square', 'soft']),
      eyeY = floor(N * 0.4),
      cell: [number, number, string, boolean][] = []
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N / 2; x++) {
        const edge = x === 0 || y === 0 || y === N - 1
        if (!(abs(y - eyeY) < 2 && x > 0) && g.raw(`p${x},${y}`) > full * (edge ? 0.55 : 1)) continue
        const eye = y === eyeY && x === N / 2 - 2
        const q = g.raw(`c${x},${y}`),
          col = eye ? c[3] : c[q < 0.24 ? 2 : q > 0.93 ? 4 : 1]
        for (const X of [x, N - 1 - x]) cell.push([X, y, col, eye])
      }
    let ox = 50,
      oy = 50
    return {
      face: true,
      bg: c[0],
      draw(p, s) {
        if (s.px !== null) {
          ox += (s.px - ox) * 0.3
          oy += (s.py! - oy) * 0.3
        }
        for (const [X, y, col, eye] of cell) {
          const cx = (X + 1.5) * S,
            cy = (y + 1.5) * S
          let z = 1 - s.h * 0.62 * Math.exp(-((hypot(cx - ox, cy - oy) / 21) ** 2)) - s.press * 0.2
          if (s.state === 'talking' && y > eyeY + 1) z -= s.level * 0.5 * (0.6 + 0.4 * sin(X))
          if (s.state === 'thinking') z -= max(0, sin(s.t * 5 - (X + y) * 0.7)) * 0.35
          if (s.state === 'happy') z -= max(0, sin(s.t * 7 - hypot(X - N / 2 + 0.5, y - N / 2 + 0.5) * 1.3)) * 0.4
          let sy = z
          if (eye) {
            z = 1
            sy = max(0.12, (1 - s.blink) * (s.state === 'asleep' ? 0.14 : 1))
          }
          const w = (S + (shape === 'square' ? 0.3 : -0.8)) * max(0.1, z),
            hh = (S + (shape === 'square' ? 0.3 : -0.8)) * max(0.1, sy)
          p.r(cx - w / 2, cy - hh / 2, w, hh, shape === 'soft' ? w * 0.28 : 0, col)
          if (eye && sy > 0.5) p.r(cx - S * 0.17 + s.lx * S * 0.2, cy - S * 0.2 + s.ly * S * 0.2, S * 0.34, S * 0.34, 0, '#fff')
        }
      },
    }
  },
}
