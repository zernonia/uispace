// The maps (choropleth, flow, globe, dot, tile, route, cluster, GeoJSON and heatmap), driven with a real mouse and
// keyboard in all six frameworks. The tile maps load CARTO's basemap over the network.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/maps/src/map-kit.ts',
  '../../packages/maps/src/tile-kit.ts',
  '../../packages/maps/src/tile-safe.ts',
  '../../packages/maps/src/choropleth-map.ts',
  '../../registry/choropleth-map/choropleth-map.spec.mjs',
  '../../packages/maps/src/flow-map.ts',
  '../../registry/flow-map/flow-map.spec.mjs',
  '../../packages/maps/src/globe-map.ts',
  '../../registry/globe-map/globe-map.spec.mjs',
  '../../packages/maps/src/dot-map.ts',
  '../../registry/dot-map/dot-map.spec.mjs',
  '../../packages/maps/src/tile-map.ts',
  '../../registry/tile-map/tile-map.spec.mjs',
  '../../packages/maps/src/route-map.ts',
  '../../registry/route-map/route-map.spec.mjs',
  '../../packages/maps/src/cluster-map.ts',
  '../../registry/cluster-map/cluster-map.spec.mjs',
  '../../packages/maps/src/geojson-map.ts',
  '../../registry/geojson-map/geojson-map.spec.mjs',
  '../../packages/maps/src/heatmap-map.ts',
  '../../registry/heatmap-map/heatmap-map.spec.mjs',
  '../../packages/theme/src/maps.css',
  '../../apps/playground/src/animated/maps-data.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    // The tile maps pull in MapLibre and fetch tiles: under a full parallel run that can be slow.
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
  const hover = async (sel, i = 0) => {
    const xy = await at(sel, i)
    assert.ok(xy, `nothing matches ${sel} [${i}]`)
    await p.mouse.move(...xy, { steps: 4 })
    await wait(300)
  }
  const tapText = async (scope, text) => {
    const i = await p.$$eval(`${scope} button`, (l, t) => l.findIndex((e) => e.textContent.includes(t)), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} button`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
  const ready = (c) => p.waitForSelector(`#${c} [data-slot=${c}][data-ready]`, { timeout: 60000 })
  return { p, visit, tap, hover, tapText, count, attr, textOf, ready }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: maps`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, hover, tapText, count, attr, textOf, ready } = kit(fw)

    // Choropleth: a region's value on hover, a click zooms in, the button zooms out, new data refills.
    await visit('choropleth-map')
    assert.ok(await count('#choropleth-map [data-slot=choropleth-map-area]') > 150, 'every country')
    // The biggest country in the southern half (Brazil).
    const brazil = await p.$$eval('#choropleth-map [data-slot=choropleth-map-area]', (l) => {
      const mid = l[0].ownerSVGElement.getBoundingClientRect()
      let best = -1
      let size = 0
      l.forEach((e, i) => {
        const r = e.getBoundingClientRect()
        if (r.y > mid.y + mid.height * 0.45 && r.width * r.height > size) [best, size] = [i, r.width * r.height]
      })
      return best
    })
    await hover('#choropleth-map [data-slot=choropleth-map-area]', brazil)
    assert.match(await textOf('#choropleth-map [data-slot=choropleth-map-tip]'), /\d/, 'a value on hover')
    await tap('#choropleth-map [data-slot=choropleth-map-area]', brazil)
    assert.equal(await count('#choropleth-map [data-slot=choropleth-map][data-zoomed]'), 1, 'zoomed in')
    await wait(800)
    await tap('#choropleth-map [data-slot=choropleth-map-reset]')
    assert.equal(await count('#choropleth-map [data-slot=choropleth-map][data-zoomed]'), 0, 'zoomed back out')
    const legend = await textOf('#choropleth-map [data-slot=choropleth-map-legend]')
    await tapText('#choropleth-map', 'New data')
    await wait(300)
    assert.notEqual(await textOf('#choropleth-map [data-slot=choropleth-map-legend]'), legend, 'new data, new steps')
    await p.focus('#choropleth-map [data-slot=choropleth-map-plot]')
    await p.keyboard.press('Home')
    await wait(200)
    assert.equal(await count('#choropleth-map [data-slot=choropleth-map-tip]'), 1, 'the arrows walk the map')

    // Flow map: a place lights its routes; an arc shows its value.
    await visit('flow-map')
    assert.equal(await count('#flow-map [data-slot=flow-map-arc]'), 12)
    await hover('#flow-map [data-slot=flow-map-dot]', 2)
    assert.match(await textOf('#flow-map [data-slot=flow-map-tip]'), /London.*routes/, 'a place and its routes')
    assert.ok(await count('#flow-map [data-slot=flow-map-arc][data-dim]') > 4, 'the other routes dim')
    await p.focus('#flow-map [data-slot=flow-map-plot]')
    await p.keyboard.press('End')
    await wait(200)
    assert.match(await textOf('#flow-map [data-slot=flow-map-tip]'), /Frankfurt/)

    // Globe: a place in the list turns the globe to it; a drag spins it.
    await visit('globe-map')
    await tapText('#globe-map [data-slot=globe-map-places]', 'Tokyo')
    assert.equal(await attr('#globe-map [data-slot=globe-map-place]', 'aria-pressed', 6), 'true', 'Tokyo chosen')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Facing tyo/)
    const [gx, gy] = await (async () => { const r = await p.$eval('#globe-map [data-slot=globe-map-plot]', (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }); return r })()
    await wait(1000)
    const before = await p.$eval('#globe-map canvas', (c) => c.toDataURL().length)
    await p.mouse.move(gx, gy)
    await p.mouse.down()
    await p.mouse.move(gx + 60, gy + 10, { steps: 6 })
    assert.equal(await count('#globe-map [data-slot=globe-map][data-dragging]'), 1, 'dragging')
    await p.mouse.move(gx + 140, gy + 20, { steps: 6 })
    await p.mouse.up()
    await wait(300)
    assert.notEqual(await p.$eval('#globe-map canvas', (c) => c.toDataURL().length), before, 'the globe turned')

    // Dot map: a place's value on hover; a new visitor adds to the total.
    await visit('dot-map')
    assert.ok((await attr('#dot-map [data-slot=dot-map-dots]', 'd')).length > 5000, 'the land as dots')
    await hover('#dot-map [data-slot=dot-map-dot]', 0)
    assert.match(await textOf('#dot-map [data-slot=dot-map-tip]'), /San Francisco.*182/)
    const total = await textOf('#dot-map [data-slot=dot-map-side] p b')
    await tapText('#dot-map', 'New visitor')
    await wait(300)
    assert.notEqual(await textOf('#dot-map [data-slot=dot-map-side] p b'), total, 'the total grows')

    // Tile map: markers on a real map; a marker opens its card, the close button shuts it.
    await visit('tile-map')
    await ready('tile-map')
    await wait(1200)
    assert.equal(await count('#tile-map [data-slot=tile-map-marker]'), 7)
    assert.match(await textOf('#tile-map [data-slot=tile-map-card]'), /Ritual Coffee/, 'the selected marker’s card')
    await tap('#tile-map [data-slot=tile-map-close]')
    assert.equal(await count('#tile-map [data-slot=tile-map-card]'), 0, 'closed')
    await tap('#tile-map [aria-label="Show all places"]')
    await wait(1100)
    await tap('#tile-map [data-slot=tile-map-marker][aria-label="Saint Frank"] > span')
    await wait(900)
    assert.equal(await attr('#tile-map [data-slot=tile-map-marker][aria-label="Saint Frank"]', 'aria-pressed'), 'true')
    assert.match(await textOf('#tile-map [data-slot=tile-map-card]'), /Saint Frank.*Polk/)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Opened saint-frank/)
    await p.keyboard.press('Escape')
    await wait(200)
    assert.equal(await count('#tile-map [data-slot=tile-map-card]'), 0, 'Escape closes the card')

    // Route map: choose another route, then play the trip.
    await visit('route-map')
    await ready('route-map')
    await tapText('#route-map [data-slot=route-map-routes]', 'Via Van Ness')
    assert.equal(await attr('#route-map [data-slot=route-map-route]', 'aria-pressed', 1), 'true', 'the second route chosen')
    const eta = await textOf('#route-map [data-slot=route-map-trip] p b')
    assert.equal(eta, '11 min')
    // A trip too long to end while a busy machine catches up: the second press must find Pause.
    await p.$eval('#route-map [data-slot=route-map]', (e) => e[Symbol.for('uispace')].controller.setPlayback(60))
    await tap('#route-map [data-slot=route-map-play]')
    assert.equal(await count('#route-map [data-slot=route-map][data-playing]'), 1, 'playing')
    await wait(2500)
    assert.notEqual(await textOf('#route-map [data-slot=route-map-trip] p small'), '5.7 km to go', 'counting down')
    await tap('#route-map [data-slot=route-map-play]')
    assert.equal(await count('#route-map [data-slot=route-map][data-playing]'), 0, 'paused')
    // A press that lands just as the trip ends was meant for Pause: it doesn't start it over.
    assert.deepEqual(await p.$eval('#route-map [data-slot=route-map]', async (e) => {
      const c = e[Symbol.for('uispace')].controller
      const b = e.querySelector('[data-slot=route-map-play]')
      c.setPlayback(1)
      c.seek(0.9)
      const off = c.subscribe(() => { if (c.getState().done) { off(); b.click() } })
      c.play()
      await new Promise((r) => setTimeout(r, 900))
      const after = c.getState().playing
      b.click()
      const again = c.getState().playing
      c.pause()
      return [after, again]
    }), [false, true], 'a late Pause leaves it ended; Play again works')

    // Cluster map: bubbles of points; clicking one zooms in and splits it.
    await visit('cluster-map')
    await ready('cluster-map')
    await wait(1500)
    assert.match(await textOf('#cluster-map [data-slot=cluster-map-legend]'), /644\s*Earthquakes/)
    const bubbles = await count('#cluster-map [data-slot=cluster-map-bubble]')
    assert.ok(bubbles > 3, `bubbles: ${bubbles}`)
    const big = await p.$$eval('#cluster-map [data-slot=cluster-map-bubble]', (l) => l.findIndex((e) => e.getAttribute('data-size') === 'lg'))
    const label = await attr('#cluster-map [data-slot=cluster-map-bubble]', 'aria-label', Math.max(0, big))
    await tap('#cluster-map [data-slot=cluster-map-bubble]', Math.max(0, big))
    await wait(1600)
    assert.ok(!(await p.$$eval('#cluster-map [data-slot=cluster-map-bubble]', (l, a) => l.some((e) => e.getAttribute('aria-label') === a), label)), 'the bubble split')

    // GeoJSON map: shapes by kind; the legend hides and shows a kind.
    await visit('geojson-map')
    await ready('geojson-map')
    assert.match(await textOf('#geojson-map [data-slot=geojson-map-legend]'), /Delivery zones\s*3.*Hubs\s*3/)
    assert.match(await attr('#geojson-map [data-slot=geojson-map]', 'aria-label'), /9 shapes/)
    await tapText('#geojson-map [data-slot=geojson-map-legend]', 'Hubs')
    assert.equal(await attr('#geojson-map [data-slot=geojson-map-legend] button', 'aria-pressed', 3), 'false', 'hubs hidden')
    await tapText('#geojson-map [data-slot=geojson-map-legend]', 'Hubs')
    assert.equal(await attr('#geojson-map [data-slot=geojson-map-legend] button', 'aria-pressed', 3), 'true', 'hubs shown again')

    // Heatmap map: density far out; zoomed in, the legend speaks of points.
    await visit('heatmap-map')
    await ready('heatmap-map')
    assert.match(await textOf('#heatmap-map [data-slot=heatmap-map-legend]'), /644\s*Earthquakes.*Density/)
    for (let i = 0; i < 6; i++) { await tap('#heatmap-map [aria-label="Zoom in"]'); await wait(150) }
    await wait(800)
    assert.match(await textOf('#heatmap-map [data-slot=heatmap-map-legend]'), /Points/, 'points close in')

    assert.deepEqual(b.errors, [])
  })
}

// MapLibre throws without WebGL; in Solid that used to stop everything after the map from working.
test('without WebGL a tile map says so, and the page goes on', async () => {
  const off = await startBrowser({ webgl: false })
  try {
    for (const fw of FRAMEWORKS) for (const c of ['tile-map', 'route-map', 'cluster-map', 'geojson-map', 'heatmap-map']) {
      off.errors.length = 0
      await off.page.goto(off.url(`components.html?fw=${fw}&c=${c}`))
      await off.page.waitForSelector('body[data-ready]', { timeout: 90000 })
      await wait(600) // the note fades in as the map would
      const r = await off.page.$eval(`#${c}`, (e) => ({
        failed: e.hasAttribute('data-error'),
        note: e.querySelector('[data-no-map] > p')?.checkVisibility({ opacityProperty: true }) && e.querySelector('[data-no-map] > p').textContent,
        buttons: [...e.querySelectorAll('[data-slot$="-map-controls"]')].filter((x) => x.checkVisibility()).length,
      }))
      assert.deepEqual(r, { failed: false, note: 'This map needs WebGL, which is off in this browser.', buttons: 0 }, `${fw}: ${c}`)
      if (c === 'route-map') {
        await off.page.$$eval('#route-map [data-slot=route-map-route]', (l) => l[1].scrollIntoView({ block: 'center' }))
        await (await off.page.$$('#route-map [data-slot=route-map-route]'))[1].click()
        await wait(200)
        assert.equal(await off.page.$$eval('#route-map [data-slot=route-map-route]', (l) => l[1].getAttribute('aria-pressed')), 'true', `${fw}: the routes still answer`)
      }
      assert.deepEqual(off.errors, [], `${fw}: ${c}`)
    }
  } finally {
    await off.close()
  }
})
