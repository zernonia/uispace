// The theme studio's sums (theme-make.ts): every theme it can make can be read, and a link gives
// back the theme it was made from. The page itself is checked by hand on the built site.
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { START, FONTS, PRESETS, brand, contrast, cssOf, decode, encode, toHex, toLch, vars } from '../../apps/site/src/theme-make.ts'

import.meta.glob(['../../apps/site/src/theme-make.ts', '../../packages/theme/src/tokens.css'])

test('words on the brand colour read, whatever the colour', () => {
  for (let h = 0; h < 360; h += 12) for (const l of [0.2, 0.4, 0.55, 0.65, 0.73, 0.76, 0.9]) for (const c of [0.01, 0.1, 0.22]) {
    const color = toHex([l, c, h])
    const b = brand({ color, exact: false })
    assert.ok(contrast(b.day, b.dayWord) >= 4.45, `${color} on light`)
    assert.ok(contrast(b.night, b.nightWord) >= 4.5, `${color} on dark`)
    assert.ok(contrast(b.night, [0.19, 0.01, 60]) >= 4.5, `${color} beside the dark page`)
    const ink = /--us-primary-ink: light-dark\(oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)/.exec(cssOf({ ...START, color }))
    if (ink) assert.ok(contrast(ink.slice(1).map(Number), [0.93, Math.min(c, 0.04), h]) >= 4.5, `${color} as words`)
  }
})

test('grey words read on every kind of grey', () => {
  const pair = (v, k) => [...Object.fromEntries(v)[k].matchAll(/oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)/g)].map((m) => m.slice(1).map(Number))
  for (const neutral of ['cool', 'pure', 'brand', 'paper']) {
    const v = vars({ ...START, neutral, color: 'd9488a' })
    const [words, page, soft] = ['--ui-muted-foreground', '--ui-background', '--ui-muted'].map((k) => pair(v, k))
    for (const i of [0, 1]) { assert.ok(contrast(words[i], page[i]) >= 4.5, neutral); assert.ok(contrast(words[i], soft[i]) >= 4.5, `${neutral}, on the soft grey`) }
  }
})

test('a link carries the theme, and a bad one does no harm', () => {
  for (const [, , code] of PRESETS) assert.equal(encode(decode(code)), code)
  assert.equal(encode(START), '')
  assert.deepEqual(vars(START), [], 'the theme as it comes needs no CSS')
  assert.deepEqual(decode('c=javascript:alert(1)&n=}body{&r=9e9&f=__proto__&v=NaN&b=&s=deep'), { ...START, radius: 20, shadow: 'deep', bounce: 0.2 })
  const [l, c, h] = toLch('b5502b')
  assert.equal(toHex([l, c, h]), 'b5502b')
  assert.ok(Object.keys(FONTS).length > 5)
})
