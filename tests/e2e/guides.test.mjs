// The guides' examples (site: /guides/): a kanban board that adds, moves and remembers; a heat map
// from a feed; a store locator that sorts by distance. Real mouse, in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'

import.meta.glob([
  '../../apps/playground/src/guides/**/*',
  '../../packages/core/src/components/kanban.ts',
  '../../packages/maps/src/heatmap-map.ts',
  '../../packages/maps/src/blocks/store-locator.ts',
])

const FEED = JSON.stringify({ features: [{ id: 'a', geometry: { coordinates: [-120, 35, 5] }, properties: { place: 'Somewhere', mag: 4.6 } }, { id: 'b', geometry: { coordinates: [140, 36, 5] }, properties: { place: 'Elsewhere', mag: 5.1 } }] })

let t
beforeAll(async () => {
  t = await startBrowser()
  await t.page.setRequestInterception(true)
  t.page.on('request', (r) => (r.url().includes('earthquake.usgs.gov') ? r.respond({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: FEED }) : r.continue()))
  await t.page.browserContext().overridePermissions(t.url(''), ['geolocation'])
  await t.page.setGeolocation({ latitude: 38.6975, longitude: -9.2 })
})
afterAll(() => t.close())

const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
for (const fw of FRAMEWORKS) {
  test(`${fw}: the kanban board adds, moves and remembers`, async () => {
    const { page, url, errors } = t
    errors.length = 0
    const at = url(`components.html?fw=${fw}&c=guide--kanban-board`)
    await page.goto(at)
    await page.evaluate(() => localStorage.removeItem('board'))
    await page.reload()
    await page.waitForSelector('.board [data-slot="kanban-card"]')
    await wait(400)
    const columns = () => page.$$eval('.board [data-slot="kanban-column"]', (all) => all.map((c) => [...c.querySelectorAll('[data-slot="kanban-card-title"]')].map((x) => x.textContent.trim())))
    await page.click('.board-add input')
    await page.keyboard.type('Ship it')
    await page.click('.board-add button')
    await wait(300)
    assert.deepEqual((await columns())[0], ['Pick the launch date', 'Write the changelog', 'Ship it'])

    const card = await (await page.$('.board [data-slot="kanban-card"]')).boundingBox()
    const done = await (await page.$$('.board [data-slot="kanban-column"]'))[2].boundingBox()
    const [x, y, tx, ty] = [card.x + 40, card.y + 15, done.x + 60, done.y + 50]
    await page.mouse.move(x, y)
    await page.mouse.down()
    for (let i = 1; i <= 15; i++) { await page.mouse.move(x + ((tx - x) * i) / 15, y + ((ty - y) * i) / 15); await wait(12) }
    await page.mouse.up()
    await wait(600)
    const moved = await columns()
    assert.ok(moved[2].includes('Pick the launch date') && !moved[0].includes('Pick the launch date'), JSON.stringify(moved))

    await page.reload()
    await page.waitForSelector('.board [data-slot="kanban-card"]')
    await wait(400)
    assert.deepEqual(await columns(), moved)
    assert.deepEqual(errors, [])
  })

  test(`${fw}: the heat map loads its feed, the store locator sorts by distance`, async () => {
    const { page, url } = t
    await page.goto(url(`components.html?fw=${fw}&c=guide--heat-map`))
    await page.waitForFunction(() => /^\s*2\s*Earthquakes/.test(document.querySelector('.quakes')?.innerText ?? ''), { timeout: 20_000 })
    await page.goto(url(`components.html?fw=${fw}&c=guide--store-locator`))
    await page.waitForSelector('.find-us [data-slot="store-locator-list"] li')
    await wait(300)
    await page.click('.find-us button')
    await page.waitForFunction(() => document.querySelector('.find-us [role="status"]').textContent.includes('Nearest first'), { timeout: 10_000 })
    const names = await page.$$eval('.find-us [data-slot="store-locator-list"] li', (all) => all.map((li) => li.querySelector('b').textContent.trim()))
    assert.deepEqual(names, ['Belém', 'Príncipe Real', 'Chiado', 'Baixa', 'Alfama'])
  })
}
