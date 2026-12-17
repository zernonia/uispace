// Shared by the generated-component tests: the browser session (set by each test file) and
// small helpers that read from it.
import { wait } from './helpers.mjs'

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
export const ctx = { b: null }

export const TOP = '#swipe-deck [data-slot=swipe-deck-card]'
export const titles = () => ctx.b.page.$$eval('#swipe-deck [data-slot=swipe-deck-card]', (l) => l.map((c) => c.textContent.trim().split(/\s{2,}|\n/)[0]))
export const button = (label) => ctx.b.page.evaluate((label) => {
  const el = [...document.querySelectorAll('#swipe-deck [data-slot=swipe-deck-actions] button')].find((e) => e.textContent.trim() === label)
  const r = el.getBoundingClientRect()
  return { at: [r.x + r.width / 2, r.y + r.height / 2], disabled: el.disabled }
}, label)
export const click = async (label) => ctx.b.page.mouse.click(...(await button(label)).at)
export const lastLog = () => ctx.b.page.$eval('#log', (e) => e.textContent)
export const settle = (ms = 900) => wait(ms)

export const rect = (sel) => ctx.b.page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom } })
export const pressText = async (scope, text) => {
  const p = await ctx.b.page.evaluate((scope, text) => {
    const el = [...document.querySelectorAll(`${scope} button`)].find((e) => e.textContent.trim() === text)
    el.scrollIntoView({ block: 'nearest' })
    const r = el.getBoundingClientRect()
    return [r.x + r.width / 2, r.y + r.height / 2]
  }, scope, text)
  await ctx.b.page.mouse.click(...p)
}


export const centerOf = async (sel, i = 0) => ctx.b.page.$$eval(sel, (l, i) => { const r = l[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, i)

/** Snapshot of a WebGL canvas, downsampled: lit pixel count and a coarse fingerprint. */
export const sampleCanvas = (sel) => ctx.b.page.$eval(sel, (c) => {
  const t = document.createElement('canvas')
  t.width = t.height = 48
  const x = t.getContext('2d')
  x.drawImage(c, 0, 0, 48, 48)
  const d = x.getImageData(0, 0, 48, 48).data
  let lit = 0
  const print = []
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] > 10) lit++
    print.push(d[i] + d[i + 1] + d[i + 2] + d[i + 3])
  }
  return { lit, print, frames: Number(c.dataset.frames ?? 0) }
})
export const differs = (a, b) => a.print.reduce((n, v, i) => n + (Math.abs(v - b.print[i]) > 24 ? 1 : 0), 0)

/**
 * A popup built on a UI SDK primitive, with the keyboard only: Enter on the trigger opens it with
 * focus inside, Escape closes it and puts focus back on the trigger.
 */
export async function keyboardPopup(trigger, content, label = trigger) {
  const p = ctx.b.page
  await p.focus(trigger)
  await p.keyboard.press('Enter')
  await wait(450)
  if ((await p.$eval(trigger, (e) => e.getAttribute('aria-expanded'))) !== 'true') throw new Error(`${label}: Enter does not open it`)
  if (!(await p.$eval(content, (e) => e.contains(document.activeElement) || e === document.activeElement))) throw new Error(`${label}: focus does not move inside`)
  await p.keyboard.press('Escape')
  await wait(450)
  if ((await p.$eval(trigger, (e) => e.getAttribute('aria-expanded'))) !== 'false') throw new Error(`${label}: Escape does not close it`)
  if (!(await p.$eval(trigger, (e) => e === document.activeElement))) throw new Error(`${label}: focus does not return to the trigger`)
}

/**
 * A radio group built on UI SDK's RadioGroup: one tab stop, and an arrow key checks the next radio
 * and moves focus to it.
 */
export async function keyboardRadios(group, label = group, role = 'radio', checked = 'aria-checked') {
  const p = ctx.b.page
  const radios = `${group} [role=${role}]`
  const stops = await p.$$eval(radios, (l) => l.filter((r) => r.tabIndex === 0).length)
  if (stops !== 1) throw new Error(`${label}: ${stops} tab stops, not one`)
  await p.$$eval(radios, (l) => l.find((r) => r.tabIndex === 0).focus())
  const was = await p.$$eval(radios, (l) => l.findIndex((r) => r === document.activeElement))
  const last = await p.$$eval(radios, (l) => l.length - 1)
  // From the last radio the arrow goes back one, in case the group doesn't wrap.
  const key = was === last ? 'ArrowLeft' : 'ArrowRight'
  await p.keyboard.press(key)
  await wait(300)
  const now = await p.$$eval(radios, (l, checked) => ({ focus: l.findIndex((r) => r === document.activeElement), checked: l.findIndex((r) => r.getAttribute(checked) === 'true') }), checked)
  if (now.focus === was || now.focus < 0) throw new Error(`${label}: ${key} does not move focus`)
  if (now.checked !== now.focus) throw new Error(`${label}: ${key} moves focus but does not check that radio`)
}

/** Tabs built on UI SDK's Tabs: one tab stop, and an arrow key selects the next tab. */
export const keyboardTabs = (list, label = list) => keyboardRadios(list, label, 'tab', 'aria-selected')

export const cssVar = (sel, name) => ctx.b.page.$eval(sel, (e, name) => parseFloat(getComputedStyle(e).getPropertyValue(name)) || 0, name)
export const box = (sel) => ctx.b.page.$eval(sel, (e) => { e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })

export const THREE_SHADERS = ['glass-blob', 'iridescent-knot', 'particle-morph', 'synth-terrain', 'silk', 'warp-tunnel', 'crystal', 'galaxy', 'breathing-sphere', 'neon-grid', 'hologram-card', 'gradient-mesh', 'caustics', 'voronoi', 'plasma', 'ink-smoke', 'liquid-chrome', 'kaleidoscope', 'ripple-rings', 'dna-helix', 'black-hole', 'code-rain', 'topography', 'fireflies', 'light-ribbons', 'low-poly-planet', 'god-rays', 'dither-gradient', 'julia-fractal', 'bar-field', 'nebula', 'truchet', 'flow-lines', 'rain-glass', 'flames', 'hex-grid', 'bubbles', 'ocean', 'plasma-ball', 'ferrofluid', 'horizon-sun', 'sand-dunes', 'point-wave', 'glass-cubes', 'cloth-flag', 'gel-button', 'ringed-planet', 'jelly-cube', 'tornado', 'snow-globe', 'constellation', 'shatter-sphere', 'sound-sphere', 'bird-flock', 'lanterns', 'isometric-city', 'neon-rings', 'sakura', 'voxel-wave', 'jellyfish', 'torii-dusk', 'lighthouse', 'desk-lamp', 'paper-boat', 'retro-tv', 'vinyl-player', 'puzzle-cube', 'hourglass', 'origami-crane', 'voxel-text', 'neon-sign', 'arcade-button', 'keycaps', 'card-fan', 'coin-flip', 'dice-roll', 'orrery', 'lava-lamp', 'gear-train', 'pendulum-wave']

export const TEMPLATES = {
  'saas-landing': [11, 'light'],
  'developer-tool': [10, 'dark'],
  'product-launch': [9, 'light'],
  company: [7, 'light'],
  'blog-and-changelog': [5, 'dark'],
  'auth-pages': [4, 'light'],
  'analytics-dashboard': [3, 'dark'],
  'ai-agent': [11, 'dark', 2],
  'music-app': [8, 'dark', 2],
  'space-travel': [9, 'dark', 2],
  fintech: [10, 'dark', 2],
  'game-studio': [7, 'dark', 2],
  meditation: [9, 'light', 2],
  'japan-travel': [7, 'light', 2],
  'sneaker-shop': [7, 'light', 1],
  'creative-agency': [8, 'dark', 2],
  security: [9, 'dark', 2],
  'ocean-charity': [8, 'light', 2],
  conference: [9, 'dark', 2],
  'coffee-roaster': [7, 'light', 2],
  architecture: [8, 'light', 1],
  'weather-app': [7, 'dark', 2],
  'api-platform': [7, 'dark', 2],
  photography: [7, 'dark', 2],
  'fitness-app': [8, 'dark', 2],
  'city-rentals': [7, 'dark', 1],
  'kids-learning': [9, 'light', 2],
  'surf-school': [9, 'light', 2],
  'audio-hardware': [8, 'dark', 2],
  'candle-shop': [6, 'dark', 2],
  'night-market': [8, 'dark', 2],
  'keyboard-shop': [7, 'dark', 2],
  'record-store': [8, 'dark', 2],
  logistics: [9, 'dark', 2],
  biotech: [8, 'light', 2],
  'coding-school': [9, 'dark', 2],
  'cocktail-bar': [7, 'dark', 2],
  'coastal-hotel': [7, 'dark', 2],
  vpn: [8, 'dark', 2],
  'print-magazine': [7, 'light', 1],
  'design-tool': [9, 'dark', 2],
  planetarium: [8, 'dark', 2],
  'storm-tours': [8, 'dark', 1],
  'ski-resort': [8, 'light', 1],
  'game-engine': [8, 'dark', 2],
  'ev-charging': [8, 'dark', 2],
  'origami-studio': [8, 'light', 2],
}
