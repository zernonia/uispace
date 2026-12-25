// The scene engine (packages/scenes/src/gl.ts, three/effect.ts): what every WebGL and Three.js
// scene gets from it. One framework is enough: the adapters only mount.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, sampleCanvas } from './shared.mjs'

import.meta.glob([
  '../../packages/scenes/src/gl.ts',
  '../../packages/scenes/src/shader-background.ts',
  '../../packages/scenes/src/three/effect.ts',
  '../../packages/scenes/src/{aurora,dot-field,galaxy,halftone,ripple-rings}.ts',
  '../../packages/pro/src/{globe,particle-text,voxel-text}.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const open = async (c, extra = '&theme=light') => {
  b.errors.length = 0
  await b.page.goto(b.url(`components.html?fw=react&c=${c}${extra}`))
  await b.page.waitForSelector('body[data-ready]')
  await drawn(c)
}
const drawn = (c, more = 0) => b.page.waitForFunction((c, n) => Number(document.querySelector(`#${c} canvas`)?.dataset.frames ?? 0) > n, { timeout: 60000 }, c, more)
const frames = (c) => b.page.$eval(`#${c} canvas`, (e) => Number(e.dataset.frames))
/** The mean colour of what is drawn, 0–255. */
const mean = (c) => b.page.$eval(`#${c} canvas`, (e) => {
  const o = document.createElement('canvas')
  o.width = o.height = 48
  const x = o.getContext('2d', { willReadFrequently: true })
  x.drawImage(e, 0, 0, 48, 48)
  const d = x.getImageData(0, 0, 48, 48).data
  const sum = [0, 0, 0, 0]
  for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 4; k++) sum[k] += k < 3 ? d[i + k] * d[i + 3] : d[i + 3]
  return sum.slice(0, 3).map((v) => v / (sum[3] || 1))
})
const far = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]))

for (const c of ['aurora', 'halftone', 'globe', 'silk']) {
  test(`${c}: takes the theme's colours again when they change`, async () => {
    await open(c)
    const light = await mean(c)
    await b.page.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
    await wait(600)
    const dark = await mean(c)
    assert.ok(far(light, dark) > 5, `light to dark (${light} to ${dark})`)
    // A new accent from a stylesheet, as a theme panel would write it.
    await b.page.evaluate(() => {
      const s = document.createElement('style')
      document.head.append(s)
      s.textContent = ':root:root:root { --ui-primary: oklch(0.6 0.2 30) !important }'
    })
    await wait(600)
    const red = await mean(c)
    assert.ok(red[0] - red[2] > dark[0] - dark[2] + 20, `red accent (${dark} to ${red})`)
    assert.deepEqual(b.errors, [])
  })
}

test('a scene in a panel pinned to the other scheme takes the panel’s colours', async () => {
  await open('globe', '&theme=dark')
  const dark = await mean('globe')
  await open('globe')
  const light = await mean('globe')
  assert.ok(far(light, dark) > 5)
  await b.page.evaluate(() => { document.querySelector('#globe').dataset.usScheme = 'dark' })
  await wait(600)
  const pinned = await mean('globe')
  assert.ok(far(pinned, dark) < far(pinned, light) / 2, `light ${light}, dark ${dark}, pinned ${pinned}`)
})

test('a resize never paints an empty canvas', async () => {
  await open('aurora')
  const empty = await b.page.evaluate(async () => {
    const root = document.querySelector('#aurora [data-slot=aurora]'), canvas = root.querySelector('canvas')
    const probe = document.createElement('canvas')
    probe.width = probe.height = 1
    const x = probe.getContext('2d', { willReadFrequently: true })
    let empty = 0
    for (let i = 0; i < 12; i++) {
      root.style.height = `${200 + i * 9}px`
      // After layout and the resize observers of this frame, before it is painted.
      await new Promise((r) => requestAnimationFrame(() => { const m = new MessageChannel(); m.port1.onmessage = r; m.port2.postMessage(0) }))
      x.clearRect(0, 0, 1, 1)
      x.drawImage(canvas, 0, 0, 1, 1)
      if (x.getImageData(0, 0, 1, 1).data[3] === 0) empty++
    }
    return empty
  })
  assert.equal(empty, 0)
})

test('reduced motion shows the finished picture, and holds it', async () => {
  await b.page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  try {
    for (const c of ['voxel-text', 'particle-text']) {
      await open(c)
      await wait(300)
      // A word: its rows and columns are full where the letters are, empty above and below.
      const s = await b.page.$eval(`#${c} canvas`, (e) => {
        const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
        x.canvas.width = e.width
        x.canvas.height = e.height
        x.drawImage(e, 0, 0)
        const d = x.getImageData(0, 0, e.width, e.height).data
        const rows = new Set()
        for (let i = 3; i < d.length; i += 4) if (d[i] > 40) rows.add(Math.floor((i >> 2) / e.width))
        return rows.size / e.height
      })
      assert.ok(s > 0.1 && s < 0.65, `${c}: the word is formed, not scattered (${s})`)
      const n = await frames(c)
      await wait(400)
      assert.equal(await frames(c), n, `${c} holds still`)
    }
  } finally {
    await b.page.emulateMediaFeatures([])
  }
})

test('voxel text stays in view in a narrow, tall box', async () => {
  await open('voxel-text')
  await b.page.evaluate(() => Object.assign(document.querySelector('#voxel-text [data-slot=voxel-text]').style, { width: '260px', height: '620px' }))
  await wait(1800)
  assert.ok((await sampleCanvas('#voxel-text canvas')).lit > 20)
})
