// Components ported from Amicro (MIT, github.com/Subhan-code/Amicro--Micro-transitions-),
// driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/loader.ts',
  '../../packages/theme/src/loaders.css',
  '../../registry/loader/loader.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
  const tapText = async (scope, text) => {
    const at = await p.$$eval(`${scope} button`, (l, t) => {
      const e = l.find((e) => e.textContent.trim() === t)
      if (!e) return null
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, text)
    assert.ok(at, `no button "${text}" in ${scope}`)
    await p.mouse.click(...at)
    await wait(350)
  }
  const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)
  const count = async (sel) => (await p.$$(sel)).length
  return { p, visit, tapText, attr, count }
}

test('every loader style has a stylesheet rule', () => {
  const css = readFileSync(new URL('../../packages/theme/src/loaders.css', import.meta.url), 'utf8')
  const src = readFileSync(new URL('../../packages/core/src/components/loader.ts', import.meta.url), 'utf8')
  const table = src.slice(src.indexOf('export const LOADERS'), src.indexOf('satisfies Record'))
  const names = [...table.matchAll(/'([a-z-]+)':/g)].map((m) => m[1])
  assert.ok(names.length > 120, `only ${names.length} styles`)
  const missing = names.filter((n) => !css.includes(`"${n}"`))
  assert.deepEqual(missing, [])
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: loader`, async () => {
    const { p, visit, tapText, attr, count } = kit(fw)
    await visit('loader')
    const art = '#loader [data-slot=loader-art]'
    assert.equal(await attr('#loader [data-slot=loader]', 'role'), 'status')
    assert.equal(await attr(art, 'data-loader'), 'bounce-dots')
    assert.equal(await attr(art, 'aria-hidden'), 'true')
    assert.equal(await count(`${art} > i`), 3)
    assert.match(await p.$eval('#loader [data-slot=loader-label]', (e) => e.textContent), /Loading/)
    assert.notEqual(await p.$eval(`${art} > i`, (e) => getComputedStyle(e).animationName), 'none')
    await tapText('#loader', 'Next style')
    assert.equal(await attr(art, 'data-loader'), 'bobbing-dots')
    // A style with more parts re-renders its parts.
    for (let i = 0; i < 4; i++) await tapText('#loader', 'Next style')
    assert.equal(await attr(art, 'data-loader'), 'fade-dots')
    assert.equal(await count(`${art} > i`), 4)
  })
}
