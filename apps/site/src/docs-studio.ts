// The theme studio: choices on the left, real components on the right, in light and in dark.
// The sums are theme-make.ts, the page's script studio.ts.
import { icon } from './icons'
import { head } from './docs-kit'
import { seg } from './render'
import { FONTS, PRESETS, brand, decode, toHex } from './theme-make'

/** What each view shows. Blocks lay themselves out for the room they get, so nothing is scaled. */
export const VIEWS: Record<string, string[]> = {
  parts: ['stat-card', 'button', 'tabs', 'area-chart', 'notification-list', 'calendar', 'todo-check', 'radio', 'donut-chart', 'slider', 'usage-meter', 'alert', 'member-list', 'segmented-control'],
  app: ['dashboard-overview', 'dashboard-orders'],
  page: ['hero-booking', 'features-grid', 'pricing-toggle'],
  form: ['form-kitchen-sink'],
}

/** Parts that are cards already. */
export const OWN_CARD = new Set(['stat-card', 'area-chart', 'notification-list', 'donut-chart', 'usage-meter', 'alert', 'member-list', 'calendar', 'todo-check'])

const range = (label: string, attr: string, min: number, max: number, step: number, value: number) =>
  `<div class="ts-field"><label class="tp-label" for="ts-${attr}">${label} <output data-ts-out="${attr}"></output></label><input id="ts-${attr}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-ts-range="${attr}"></div>`
const choice = (label: string, attr: string, items: [string, string][], value?: string) => `<div class="ts-field"><span class="tp-label">${label}</span>${seg(label, `ts-${attr}`, items, value ?? items[0][0], 'ts-seg')}</div>`

/** A preset as a small picture of itself: its page, its words, its button and its corners. */
export const card = ([name, note, code]: (typeof PRESETS)[number]) => {
  const t = decode(code), b = brand(t)
  const page = { warm: '#fdfcfa', cool: '#fafcfe', pure: '#fcfcfc', brand: `oklch(0.985 0.012 ${b.given[2].toFixed(0)})`, paper: '#f9f6ee' }[t.neutral]
  return `<button type="button" class="ts-preset" data-ts-preset="${code}" aria-pressed="false" style="--p:${code ? `#${toHex(b.day)}` : 'oklch(0.53 0.2 277)'};--w:${b.bright ? '#241c08' : '#fff'};--pg:${page};--r:${t.radius}px;--f:${FONTS[t.font][1].replace(/"/g, "'")}"><span class="ts-mini" aria-hidden="true"><b>Ag</b><i></i><u></u></span><span class="ts-name">${name}<small>${note}</small></span></button>`
}

export function studio() {
  return `<div class="page ts" data-ts>
    ${head('Theme studio', 'Start from your colour, your logo or a preset, and watch real components take it on in light and dark. Then copy the CSS, or send the link: the whole theme is in it.')}
    <div class="ts-presets" role="group" aria-label="Presets">${PRESETS.map(card).join('')}</div>
    <div class="ts-body">
      <form class="ts-side" aria-label="Theme" onsubmit="return false">
        <div class="ts-field">
          <label class="tp-label" for="ts-hex">Brand colour</label>
          <div class="ts-color"><input type="color" value="#5356d6" data-ts-pick aria-label="Pick a colour"><input id="ts-hex" value="#5356d6" spellcheck="false" autocomplete="off" maxlength="7" data-ts-hex><button type="button" data-slot="button" data-ts-logo>${icon('browse')}From a logo</button><input type="file" accept="image/*" hidden data-ts-file aria-label="Your logo"></div>
          <div class="ts-found" data-ts-found hidden role="group" aria-label="Colours in your logo"></div>
          <p class="ts-note" data-ts-note role="status"></p>
          <label class="ts-exact" data-ts-exact-row hidden><input type="checkbox" data-ts-exact>Use my exact colour anyway</label>
        </div>
        ${choice('Greys', 'neutral', [['warm', 'Warm'], ['cool', 'Cool'], ['pure', 'Pure'], ['brand', 'Tinted'], ['paper', 'Paper']])}
        ${range('Corners', 'radius', 0, 20, 1, 10)}
        ${choice('Shadows', 'shadow', [['flat', 'Flat'], ['soft', 'Soft'], ['deep', 'Deep']], 'soft')}
        ${choice('Spacing', 'density', [['compact', 'Compact'], ['regular', 'Regular'], ['roomy', 'Roomy']], 'regular')}
        <div class="ts-field"><span class="tp-label">Font</span><div class="ts-fonts" role="group" aria-label="Font">${Object.entries(FONTS).map(([k, [name, stack]]) => `<button type="button" data-ts-font="${k}" aria-pressed="false" style="font-family:${stack.replace(/"/g, "'")}">${name}</button>`).join('')}</div></div>
        ${choice('Charts', 'chart', [['varied', 'Many colours'], ['brand', 'From the brand']])}
        ${range('Speed', 'speed', 0.4, 1.8, 0.05, 1)}
        ${range('Bounce', 'bounce', 0, 0.6, 0.05, 0.2)}
      </form>
      <div class="ts-main">
        <div class="ts-bar">
          ${seg('What to show', 'ts-view', [['parts', 'Components'], ['app', 'Dashboard'], ['page', 'Landing page'], ['form', 'Forms']])}
          ${seg('Light or dark', 'ts-scheme', [['light', 'Light', 'sun'], ['both', 'Both', 'scheme'], ['dark', 'Dark', 'moon']], 'both')}
        </div>
        <div class="ts-stages" data-ts-stages data-show="both">
          ${['light', 'dark'].map((s) => `<section class="ts-stage" data-us data-us-scheme="${s}" data-studio="${s}" aria-label="Preview in ${s}"></section>`).join('')}
        </div>
    <div class="ts-take" role="toolbar" aria-label="Your theme">
      <button type="button" data-slot="button" data-ts-shuffle>${icon('sparkles')}Surprise me</button>
      <button type="button" data-slot="button" data-ts-reset>${icon('reset')}Reset</button>
      <span></span>
      <button type="button" data-slot="button" data-ts-site aria-pressed="false">${icon('palette')}<span>Use on this site</span></button>
      <button type="button" data-slot="button" data-ts-prompt>${icon('bot')}Copy for your agent</button>
      <button type="button" data-slot="button" data-ts-link>${icon('plug')}Copy link</button>
      <button type="button" data-slot="button" data-variant="solid" data-ts-css>${icon('copy')}Copy CSS</button>
    </div>
      </div>
    </div>
  </div>`
}
