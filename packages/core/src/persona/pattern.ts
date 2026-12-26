// Tiles and maze: grids whose squares turn a quarter as the pointer enters them.
import { f, amp, flips, type PersonaStyle } from './kit'

const { abs, min, floor } = Math
const T9: Record<string, string> = {
  quarter: 'M-17 -17H17A34 34 0 0 1 -17 17Z',
  half: 'M-17 -17H17A17 17 0 0 1 -17 -17Z',
  triangle: 'M-17 17V-17L17 17Z',
  arch: 'M-17 17V0A17 17 0 0 1 17 0V17H7V0A7 7 0 0 0 -7 0V17Z',
  leaf: 'M-17 -17A34 34 0 0 1 17 17A34 34 0 0 1 -17 -17Z',
  drop: 'M-17 -17H0A17 17 0 1 1 -17 0Z',
}
export const tiles: PersonaStyle = {
  name: 'tiles',
  art(g, c) {
    const n = g.num('grid', 2, 4, 1),
      only = g.pick('piece', ['mixed', 'mixed', ...Object.keys(T9)], ['mixed', ...Object.keys(T9)]),
      S = 100 / n,
      K = Object.keys(T9),
      fl = flips(n * n, n)
    const cells = Array.from({ length: n * n }, (_, i): [string, number, string, string] => {
      const a = floor(g.raw('a' + i, 0, 5))
      let b = floor(g.raw('b' + i, 0, 5))
      if (b === a) b = (b + 1 + floor(g.raw('d' + i, 0, 4))) % 5
      return [T9[only === 'mixed' ? K[floor(g.raw('k' + i) * K.length)] : only], floor(g.raw('r' + i, 0, 4)) * 90, c[a], c[b]]
    })
    return {
      bg: c[0],
      step: fl.step,
      draw(p, s) {
        cells.forEach(([d, r, a, b], i) => {
          const x = (i % n) * S + S / 2,
            y = floor(i / n) * S + S / 2
          p.r(x - S / 2 - 0.2, y - S / 2 - 0.2, S + 0.4, S + 0.4, 0, a)
          p.in(x, y, r + fl.x[i] * 90, (S / 34) * (1 - min(0.25, abs(fl.v[i]) * 0.03) - s.press * 0.15))
          p.d(d, b)
          p.out()
        })
      },
    }
  },
}

export const maze: PersonaStyle = {
  name: 'maze',
  art(g, c) {
    const n = g.num('grid', 3, 4, 1),
      S = 100 / n,
      w = g.num('width', 0.24, 0.46) * S,
      kind = g.pick('line', ['curved', 'straight']),
      inner = g.pick('core', ['line', 'none']),
      fl = flips(n * n, n)
    const cells = Array.from({ length: n * n }, (_, i): [number, boolean] => [g.raw('r' + i) < 0.5 ? 0 : 90, kind === 'curved']),
      m = S / 2,
      q = f(m)
    const A = `M${q} ${-S}A${q} ${q} 0 0 0 ${S} ${-q}M0 ${-q}A${q} ${q} 0 0 1 ${-q} 0`,
      curve = `M0 ${-q}A${q} ${q} 0 0 1 ${-q} 0M0 ${q}A${q} ${q} 0 0 1 ${q} 0`,
      line = `M0 ${-q}L${-q} 0M0 ${q}L${q} 0`
    return {
      bg: c[0],
      step: fl.step,
      draw(p, s) {
        const g1 = w * (1 + amp(s) * 0.3 - s.press * 0.3)
        for (const [col, ww] of (inner === 'line'
          ? [
              [c[1], g1],
              [c[4], g1 * 0.28],
            ]
          : [[c[1], g1]]) as [string, number][])
          cells.forEach(([r, cu], i) => {
            p.in((i % n) * S + m, floor(i / n) * S + m, r + fl.x[i] * 90)
            p.d(cu ? curve : line, null, col, ww)
            p.out()
          })
      },
    }
  },
}
