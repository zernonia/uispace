// Motion components: ring, typewriter, scramble, ripple, theme toggle and more, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, button, click, lastLog, pressText, sampleCanvas, differs, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/avatar-stack.ts',
  '../../packages/core/src/components/compare-slider.ts',
  '../../packages/core/src/components/expanding-search.ts',
  '../../packages/core/src/components/flip-clock.ts',
  '../../packages/core/src/components/hover-preview.ts',
  '../../packages/core/src/components/progress-ring.ts',
  '../../packages/core/src/components/radial-menu.ts',
  '../../packages/core/src/components/ripple.ts',
  '../../packages/core/src/components/scramble-text.ts',
  '../../packages/core/src/components/shine-border.ts',
  '../../packages/core/src/components/sortable-list.ts',
  '../../packages/core/src/components/steps.ts',
  '../../packages/core/src/components/theme-toggle.ts',
  '../../packages/core/src/components/todo-check.ts',
  '../../packages/core/src/components/typewriter.ts',
  '../../packages/pro/src/cursor-trail.ts',
  '../../packages/pro/src/starfield.ts',
  '../../packages/theme/src/animated.css',
  '../../packages/theme/src/motion.css',
  '../../registry/avatar-stack/avatar-stack.spec.mjs',
  '../../registry/compare-slider/compare-slider.spec.mjs',
  '../../registry/expanding-search/expanding-search.spec.mjs',
  '../../registry/flip-clock/flip-clock.spec.mjs',
  '../../registry/hover-preview/hover-preview.spec.mjs',
  '../../registry/progress-ring/progress-ring.spec.mjs',
  '../../registry/radial-menu/radial-menu.spec.mjs',
  '../../registry/ripple/ripple.spec.mjs',
  '../../registry/scramble-text/scramble-text.spec.mjs',
  '../../registry/shine-border/shine-border.spec.mjs',
  '../../registry/sortable-list/sortable-list.spec.mjs',
  '../../registry/steps/steps.spec.mjs',
  '../../registry/theme-toggle/theme-toggle.spec.mjs',
  '../../registry/todo-check/todo-check.spec.mjs',
  '../../registry/typewriter/typewriter.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: twenty more (ring, typewriter, scramble, ripple, theme toggle, avatars, shine, steps, todo, compare, search, sortable, preview, flip clock, radial, wave lines, orb, halftone, trail, starfield)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(250)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }

    await visit('progress-ring')
    await pressText('#progress-ring', 'Shuffle')
    await wait(1300)
    const v = await attr('#progress-ring [data-slot=progress-ring]', 'aria-valuenow')
    assert.equal(await textOf('#progress-ring [data-slot=progress-ring-value]'), `${v}%`, 'the number lands on the value')

    await visit('typewriter')
    await wait(1200)
    const typed = await textOf('#typewriter [data-slot=typewriter-text]')
    assert.ok(typed.length > 2 && 'Build once.'.startsWith(typed), `types (${typed})`)

    await visit('scramble-text')
    await wait(1600)
    assert.equal(await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => [...e.childNodes].filter((n) => n.nodeType !== 8 && n.dataset?.slot !== 'sr-only').map((n) => n.textContent).join('').trim()), await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => e.querySelector('[data-slot=sr-only]')?.textContent.trim()))
    await pressText('#scramble-text', 'Next line')
    await wait(1800)
    assert.equal(await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => [...e.childNodes].filter((n) => n.nodeType !== 8 && n.dataset?.slot !== 'sr-only').map((n) => n.textContent).join('').trim()), 'Motion that feels native, in every framework.')

    await visit('ripple')
    let r = await box('#ripple button')
    await b.page.mouse.move(r.x + 20, r.y + r.h / 2)
    await b.page.mouse.down()
    await wait(120)
    assert.equal((await b.page.$$('#ripple [data-slot=ripple-wave]')).length, 1, 'a ripple spreads')
    await b.page.mouse.up()
    await wait(1100)
    assert.equal((await b.page.$$('#ripple [data-slot=ripple-wave]')).length, 0, 'and fades')

    await visit('theme-toggle')
    await clickSel('#theme-toggle [data-slot=theme-toggle]')
    await wait(100)
    assert.equal(await attr('#theme-toggle [data-slot=theme-toggle]', 'aria-pressed'), 'true')
    assert.equal(await lastLog(), 'Dark theme')

    await visit('avatar-stack')
    assert.equal((await b.page.$$('#avatar-stack [data-slot=avatar-stack-item]')).length, 5)
    assert.equal(await textOf('#avatar-stack [data-slot=avatar-stack-more]'), '+2')

    await visit('shine-border')
    assert.ok(await b.page.$eval('#shine-border [data-slot=shine-border]', (e) => e.getAnimations().length > 0), 'shine runs')

    await visit('steps')
    await pressText('#steps', 'Next')
    await wait(200)
    assert.equal(await textOf('#steps [aria-current=step] [data-slot=steps-label]'), 'Team')

    await visit('todo-check')
    await clickSel('#todo-check [aria-label="Charge the camera"]')
    await wait(100)
    assert.equal(await attr('#todo-check [aria-label="Charge the camera"]', 'aria-checked'), 'true')
    assert.equal(await textOf('#todo-check [data-slot=todo-check-summary]'), '2 left')
    assert.equal(await lastLog(), 'Charge the camera: done')

    await visit('compare-slider')
    r = await box('#compare-slider [data-slot=compare-slider]')
    await b.page.mouse.click(r.x + r.w * 0.25, r.y + r.h / 2)
    await wait(400)
    assert.ok(Math.abs(Number(await attr('#compare-slider [data-slot=compare-slider]', 'aria-valuenow')) - 25) <= 1, 'wipes to the pointer')

    await visit('expanding-search')
    await clickSel('#expanding-search [data-slot=expanding-search-button]')
    await wait(500)
    assert.ok(await b.page.$eval('#expanding-search [data-slot=expanding-search]', (e) => e.hasAttribute('data-open')))
    await b.page.keyboard.type('springs')
    await b.page.keyboard.press('Enter')
    await wait(100)
    assert.equal(await lastLog(), 'Searching for “springs”')
    await b.page.keyboard.press('Escape')
    await wait(400)
    assert.ok(await b.page.$eval('#expanding-search [data-slot=expanding-search-button]', (e) => e === document.activeElement), 'Escape puts focus back on the button')

    await visit('sortable-list')
    const order = () => b.page.$$eval('#sortable-list [data-slot=sortable-label]', (l) => l.map((e) => e.textContent).join(','))
    r = await box('#sortable-list [data-slot=sortable-handle]')
    const step = (await box('#sortable-list [data-slot=sortable-item]:nth-child(2)')).y - (await box('#sortable-list [data-slot=sortable-item]')).y
    await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2)
    await b.page.mouse.down()
    for (let i = 1; i <= 12; i++) { await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2 + (step * 2.1 * i) / 12); await wait(16) }
    await b.page.mouse.up()
    await wait(700)
    assert.equal(await order(), 'Paper Lanterns,Northbound,Low Tide,Lavender Hour,Dune Drive')
    assert.equal(await lastLog(), 'Moved Low Tide to 3')

    await visit('hover-preview')
    r = await box('#hover-preview [data-slot=hover-preview-item]:nth-child(2)')
    await b.page.mouse.move(r.x + 40, r.y + r.h / 2, { steps: 4 })
    await wait(300)
    assert.ok(await b.page.$eval('#hover-preview [data-slot=hover-preview-card]', (e) => e.hasAttribute('data-open')))
    assert.equal(await textOf('#hover-preview [data-slot=hover-preview-card]'), 'Temple season')

    await visit('flip-clock')
    const l1 = await attr('#flip-clock [data-slot=flip-clock]', 'aria-label')
    assert.match(l1, /^\d\d:\d\d:\d\d$/)
    await wait(1100)
    assert.notEqual(await attr('#flip-clock [data-slot=flip-clock]', 'aria-label'), l1, 'ticks')

    await visit('radial-menu')
    await clickSel('#radial-menu [data-slot=radial-menu-trigger]')
    await wait(600)
    assert.ok(await b.page.$eval('#radial-menu [data-slot=radial-menu]', (e) => e.hasAttribute('data-open')))
    await clickSel('#radial-menu [aria-label="New note"]')
    await wait(100)
    assert.equal(await lastLog(), 'New note')
    assert.ok(!(await b.page.$eval('#radial-menu [data-slot=radial-menu]', (e) => e.hasAttribute('data-open'))))

    for (const c of ['wave-lines', 'orb', 'halftone']) {
      await visit(c)
      await wait(300)
      assert.ok((await sampleCanvas(`#${c} canvas`)).lit > 500, `${c} draws`)
    }
    await visit('cursor-trail')
    r = await box('#cursor-trail [data-slot=cursor-trail]')
    await b.page.mouse.move(r.x + 20, r.y + 20)
    await b.page.mouse.move(r.x + r.w - 20, r.y + r.h - 20, { steps: 12 })
    assert.ok((await sampleCanvas('#cursor-trail canvas')).lit > 10, 'the trail follows')
    await visit('starfield')
    const s1 = await sampleCanvas('#starfield canvas')
    assert.ok(s1.lit > 20)
    r = await box('#starfield [data-slot=starfield]')
    await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2)
    await b.page.mouse.down()
    await wait(500)
    assert.ok(differs(s1, await sampleCanvas('#starfield canvas')) > 20, 'warp')
    await b.page.mouse.up()
    assert.deepEqual(b.errors, [])
  })
}
