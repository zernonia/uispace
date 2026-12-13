// The map blocks, driven with a real mouse and keyboard in all six frameworks: each wires a map
// to lists, tabs, filters or a search, so these check that an event on one side reaches the other.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

import.meta.glob([
  '../../packages/core/src/blocks/{analytics-map,analytics-card,uptime-monitor,choropleth-report,quake-watch,delivery-tracker,logistics-network,community-globe,store-locator,map-memo}.ts',
  '../../registry/{analytics-map,analytics-card,uptime-monitor,choropleth-report,quake-watch,delivery-tracker,logistics-network,community-globe,store-locator}/*.spec.mjs',
  '../../packages/theme/src/blocks-maps.css',
  '../../apps/playground/src/animated/maps-data.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    // The map blocks pull in the world atlas and MapLibre: give the first load time.
    await p.waitForSelector('body[data-ready]', { timeout: 90000 })
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
  const at = (sel, i = 0) => p.$$eval(sel, (l, i) => {
    const e = l[i]
    if (!e) return null
    e.scrollIntoView({ block: 'center' })
    const r = e.getBoundingClientRect()
    return [r.x + r.width / 2, r.y + r.height / 2]
  }, i)
  const tap = async (sel, i = 0) => {
    const xy = await at(sel, i)
    assert.ok(xy, `nothing matches ${sel} [${i}]`)
    await p.mouse.click(...xy)
    await wait(350)
  }
  const tapText = async (scope, text) => {
    const i = await p.$$eval(`${scope} button`, (l, t) => l.findIndex((e) => e.textContent.includes(t)), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} button`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
  return { p, visit, tap, tapText, count, attr, textOf }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: map blocks`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    // Analytics map: a visitor arrives and the live figure counts up.
    await visit('analytics-map')
    assert.match(await textOf('#analytics-map [data-slot=analytics-map-live]'), /Live/)
    const before = await textOf('#analytics-map [data-slot=stat-card]')
    await wait(3600)
    assert.notEqual(await textOf('#analytics-map [data-slot=stat-card]'), before, 'a visitor arrived')

    // Analytics card: the number, its change in words and the map.
    await visit('analytics-card')
    assert.match(await textOf('#analytics-card [data-slot=analytics-card-head]'), /12,480.*Up 11\.4% on last week/)
    assert.ok((await attr('#analytics-card [data-slot=dot-map-dots]', 'd')).length > 1000, 'the dot map draws')

    // Uptime monitor: a location chosen in the list opens on the map too.
    await visit('uptime-monitor')
    await p.waitForSelector('#uptime-monitor [data-slot=tile-map][data-ready]', { timeout: 60000 })
    assert.match(await textOf('#uptime-monitor [data-slot=uptime-monitor-bar]'), /3 of 10 locations need attention/)
    await tapText('#uptime-monitor [data-slot=uptime-monitor-list]', 'Johannesburg')
    await wait(900)
    assert.equal(await attr('#uptime-monitor [data-slot=uptime-monitor-list] button', 'aria-pressed', 5), 'true')
    assert.match(await textOf('#uptime-monitor [data-slot=tile-map-card]'), /Johannesburg.*Down/)
    assert.match(await textOf('#uptime-monitor [data-panel=history]'), /Johannesburg, last 90 days/)

    // Choropleth report: another metric re-ranks the list.
    await visit('choropleth-report')
    assert.match(await textOf('#choropleth-report [data-panel=rank]'), /Top 6 by revenue/)
    await tapText('#choropleth-report [data-slot=choropleth-report-bar]', 'Growth')
    await wait(400)
    assert.match(await textOf('#choropleth-report [data-panel=rank]'), /Top 6 by growth.*Vietnam/)

    // Quake watch: the filter thins the events.
    await visit('quake-watch')
    assert.match(await textOf('#quake-watch [data-slot=quake-watch-bar]'), /644 of 644/)
    await tapText('#quake-watch [data-slot=quake-watch-bar]', '6.0+')
    await wait(400)
    const shown = await textOf('#quake-watch [data-slot=quake-watch-bar] small')
    assert.ok(/^\d+ of 644$/.test(shown) && !shown.startsWith('644'), `filtered: ${shown}`)
    assert.match(await textOf('#quake-watch [data-panel=strongest]'), /Magnitude 6\.0 and up/)

    // Delivery tracker: the order on its way, the courier and the bag.
    await visit('delivery-tracker')
    assert.match(await textOf('#delivery-tracker [data-slot=delivery-tracker-status]'), /On the way.*about 9 min/)
    assert.match(await textOf('#delivery-tracker [data-panel=order]'), /Order #4821.*Sam Ortiz.*Green curry bowl.*\$42\.60/)
    await tap('#delivery-tracker [data-slot=route-map-play]')
    assert.equal(await count('#delivery-tracker [data-slot=route-map][data-playing]'), 1, 'the trip plays')

    // Logistics network: lanes on the map, figures and the busiest lanes beside it.
    await visit('logistics-network')
    assert.ok(await count('#logistics-network [data-slot=flow-map-arc]') >= 11, 'the lanes are drawn')
    assert.match(await textOf('#logistics-network [data-slot=logistics-network-side]'), /12,420.*Los Angeles → Dallas/)

    // Community globe: "Awake now" filters the members; choosing one presses it.
    await visit('community-globe')
    const all = await count('#community-globe [data-slot=community-globe-list] li')
    await tap('#community-globe [data-slot=community-globe-awake]')
    assert.equal(await attr('#community-globe [data-slot=community-globe-awake]', 'aria-pressed'), 'true')
    const awake = await count('#community-globe [data-slot=community-globe-list] li')
    assert.ok(awake <= all, `awake ${awake} of ${all}`)
    await tap('#community-globe [data-slot=community-globe-list] button', 0)
    assert.equal(await attr('#community-globe [data-slot=community-globe-list] button', 'aria-pressed', 0), 'true')

    // Store locator: a search narrows the list and the map.
    await visit('store-locator')
    await p.waitForSelector('#store-locator [data-slot=tile-map][data-ready]', { timeout: 60000 })
    assert.equal(await count('#store-locator [data-slot=tile-map-marker]'), 7)
    await tap('#store-locator [data-slot=store-locator-side] input')
    await p.keyboard.type('valencia', { delay: 30 })
    await wait(500)
    assert.equal(await count('#store-locator [data-slot=store-locator-list] li'), 2)
    assert.equal(await count('#store-locator [data-slot=tile-map-marker]'), 2, 'the map follows the search')
    await tapText('#store-locator [data-slot=store-locator-list]', 'Four Barrel')
    await wait(900)
    assert.match(await textOf('#store-locator [data-slot=tile-map-card]'), /Four Barrel/)

    assert.deepEqual(b.errors, [])
  })
}
