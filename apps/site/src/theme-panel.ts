// The site-wide theme customizer: accent, radius and font for every preview (and the site
// itself), kept across visits, with the CSS to paste into your own app.
import { icon } from './icons'
import { remembered, setCookie } from './cookies'

export interface UserTheme { hue: number | null; chroma: number; radius: number | null; font: string | null; /** A theme from the studio, by its link's code. */ made?: string }
const KEY = 'us-user-theme'
const DEFAULT: UserTheme = { hue: null, chroma: 1, radius: null, font: null }

export const SWATCHES: [string, number | null][] = [['Default', null], ['Blue', 250], ['Sky', 225], ['Teal', 190], ['Green', 150], ['Lime', 125], ['Amber', 70], ['Orange', 45], ['Rose', 15], ['Pink', 350], ['Violet', 305], ['Neutral', -1]]
export const FONTS: [string, string | null][] = [['Inter', null], ['System', 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'], ['Serif', 'ui-serif, "New York", Charter, Georgia, serif'], ['Rounded', 'ui-rounded, "SF Pro Rounded", "Nunito", ui-sans-serif, system-ui, sans-serif'], ['Mono', 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace']]

function load(): UserTheme {
  try {
    return { ...DEFAULT, ...JSON.parse(remembered(KEY) ?? '{}') }
  } catch {
    return { ...DEFAULT }
  }
}
let theme = load()

// A studio theme's tokens: worked out there (theme-make.ts stays out of the entry), and read back
// from the stylesheet that index.html put in the page.
let madeVars: [string, string][] = theme.made === undefined ? [] : [...(remembered(`${KEY}-css`) ?? '').matchAll(/^  (--[\w-]+): (.*);$/gm)].map((m) => [m[1], m[2]])

/** The code of the studio theme the site wears, or null. */
export const siteTheme = () => theme.made ?? null
export function setSiteTheme(code: string | null, vars: [string, string][]) {
  theme = code === null ? { ...DEFAULT } : { ...DEFAULT, made: code }
  madeVars = vars
  setCookie(KEY, code === null || !vars.length ? null : JSON.stringify(theme))
  applyUserTheme()
  document.documentElement.dispatchEvent(new CustomEvent('us-site-theme'))
}

/** The tokens this theme changes, as declarations. */
export function themeVars(t: UserTheme = theme): [string, string][] {
  const out: [string, string][] = []
  if (t.made !== undefined) return madeVars
  if (t.hue !== null) {
    // Neutral: an ink accent (near-black in light, near-white in dark).
    const [l1, c1, l2, c2, h] = t.hue < 0 ? [0.28, 0.01, 0.92, 0.01, 275] : [0.53, 0.2 * t.chroma, 0.72, 0.15 * t.chroma, t.hue]
    out.push(['--ui-primary', `light-dark(oklch(${l1} ${c1.toFixed(3)} ${h}), oklch(${l2} ${c2.toFixed(3)} ${h}))`])
    out.push(['--ui-primary-foreground', t.hue < 0 ? 'light-dark(oklch(0.99 0 0), oklch(0.2 0.01 275))' : `light-dark(oklch(0.99 0.004 ${h}), oklch(0.2 0.04 ${h}))`])
    out.push(['--ui-ring', `light-dark(oklch(${l1} ${c1.toFixed(3)} ${h} / 0.22), oklch(${l2} ${c2.toFixed(3)} ${h} / 0.32))`])
    out.push(['--ui-ring-border', `light-dark(oklch(${l1} ${c1.toFixed(3)} ${h} / 0.7), oklch(${l2} ${c2.toFixed(3)} ${h} / 0.8))`])
    out.push(['--us-chart-1', 'var(--ui-primary)'])
  }
  if (t.radius !== null) out.push(['--ui-radius', `${t.radius}px`])
  if (t.font) out.push(['--ui-font-sans', t.font])
  return out
}

/** CSS to paste after `@uispace/theme`. */
export function themeCss(t: UserTheme = theme) {
  const vars = themeVars(t)
  return vars.length ? `/* After import '@uispace/theme' */\n:root,\n[data-us],\n[data-us-scheme] {\n${vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n` : ''
}

/** Apply the saved theme to the page; call once at start-up. */
export function applyUserTheme(t: UserTheme = theme) {
  let style = document.getElementById('us-user-theme') as HTMLStyleElement | null
  // Nothing to put in it: even an empty stylesheet makes the browser work the page out again.
  if (!style && !themeVars(t).length) return setCookie(`${KEY}-css`, null)
  if (!style) {
    style = document.createElement('style')
    style.id = 'us-user-theme'
    document.head.append(style)
  }
  const vars = themeVars(t)
  document.documentElement.toggleAttribute('data-user-theme', vars.length > 0)
  // [data-us-scheme] redeclares the tokens, so it needs them too; a template's own brand
  // (set inline on its page) still wins.
  // html:root[data-user-theme] outranks the site's own "accent follows the framework" rule.
  const decl = vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')
  const focus = t.hue !== null || (t.made !== undefined && !vars.some(([k]) => k === '--us-focus')) ? '\n  --us-focus: var(--ui-primary);' : ''
  const font = t.font || vars.some(([k]) => k === '--ui-font-sans') ? `\n[data-stage], [data-preview], [data-demo-stage], .preview-page { font-family: var(--ui-font-sans); }` : ''
  style.textContent = vars.length ? `html:root[data-user-theme], html:root[data-user-theme] [data-us-scheme]:not([data-studio]) {\n${decl}${focus}\n}${font}` : ''
  // The stylesheet itself goes in a cookie too, for the inline script in index.html to apply
  // before first paint.
  setCookie(`${KEY}-css`, style.textContent || null)
}

export function setupThemePanel(root: HTMLElement, opts: { toast: (s: string) => void; onChange?: () => void }) {
  const button = root.querySelector<HTMLButtonElement>('[data-theme-panel-toggle]')
  const panel = root.querySelector<HTMLElement>('[data-theme-panel]')
  if (!button || !panel) return
  const save = () => {
    setCookie(KEY, themeVars(theme).length ? JSON.stringify(theme) : null)
    applyUserTheme()
    sync()
    opts.onChange?.()
  }
  // With no accent picked, the previews follow the chosen framework: the first swatch and the
  // sliders show that colour, not a fixed one.
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const followed = () => {
    const css = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
    if (!pen || !css) return { hue: 277, chroma: 1 }
    pen.fillStyle = css
    pen.fillRect(0, 0, 1, 1)
    const [r, g, b] = [...pen.getImageData(0, 0, 1, 1).data].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0815 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b)
    const x = 1.978 * l - 2.4286 * m + 0.4506 * s, y = 0.0259 * l + 0.7828 * m - 0.8087 * s
    return { hue: Math.round((Math.atan2(y, x) * 180) / Math.PI + 360) % 360, chroma: Math.min(1.2, Math.max(0.3, Math.hypot(x, y) / 0.2)) }
  }
  const sync = () => {
    const own = followed()
    for (const b of panel.querySelectorAll<HTMLElement>('[data-hue]')) b.setAttribute('aria-pressed', String(theme.made === undefined && (b.dataset.hue === '' ? null : Number(b.dataset.hue)) === theme.hue))
    for (const b of panel.querySelectorAll<HTMLElement>('[data-font]')) b.setAttribute('aria-pressed', String(theme.made === undefined && (b.dataset.font || null) === theme.font))
    const hue = panel.querySelector<HTMLInputElement>('[data-hue-range]')!
    if (theme.hue === null || theme.hue >= 0) hue.value = String(theme.hue ?? own.hue)
    panel.querySelector<HTMLInputElement>('[data-chroma]')!.value = String(theme.hue === null ? own.chroma : theme.chroma)
    panel.querySelector<HTMLInputElement>('[data-radius]')!.value = String(theme.radius ?? 10)
    panel.querySelector('[data-radius-out]')!.textContent = theme.radius === null ? 'default' : `${theme.radius}px`
    button.toggleAttribute('data-active', themeVars().length > 0)
  }
  panel.innerHTML = `
    <header class="tp-head"><strong>${icon('palette')}Theme</strong><button type="button" class="tp-reset" data-tp-reset>${icon('reset')}Reset</button></header>
    <p class="tp-lede">Applies to every preview on the site. Copy the CSS to use it in your app.</p>
    <div class="tp-field"><span class="tp-label">Accent</span>
      <div class="tp-swatches" role="group" aria-label="Accent colour">${SWATCHES.map(([n, h]) => `<button type="button" data-hue="${h ?? ''}" aria-label="${n}" title="${h === null ? 'Default: follows the framework' : n}" style="${h === null ? 'background:var(--accent)' : `--h:${h < 0 ? 275 : h};${h < 0 ? '--c:0.01' : ''}`}"></button>`).join('')}</div>
      <label class="tp-range"><span>Hue</span><input type="range" min="0" max="360" step="1" value="${theme.hue !== null && theme.hue >= 0 ? theme.hue : 277}" data-hue-range aria-label="Accent hue"></label>
      <label class="tp-range"><span>Vivid</span><input type="range" min="0.3" max="1.2" step="0.05" value="${theme.chroma}" data-chroma aria-label="Accent strength"></label>
    </div>
    <div class="tp-field"><label class="tp-label" for="tp-radius">Radius <output data-radius-out></output></label><input id="tp-radius" type="range" min="0" max="22" step="1" value="${theme.radius ?? 10}" data-radius></div>
    <div class="tp-field"><span class="tp-label">Font</span><div class="tp-fonts" role="group" aria-label="Font">${FONTS.map(([n, f]) => `<button type="button" data-font="${f ? f.replace(/"/g, '&quot;') : ''}" style="font-family:${f ? f.replace(/"/g, "'") : 'Inter, sans-serif'}">${n}</button>`).join('')}</div></div>
    <a class="tp-more" href="/theme-studio/">${icon('sparkles')}More in the theme studio</a>
    <button type="button" class="tp-copy" data-slot="button" data-variant="solid" data-tp-copy>${icon('copy')}Copy theme CSS</button>`
  sync()
  document.documentElement.addEventListener('us-site-theme', sync)
  new MutationObserver(sync).observe(document.documentElement, { attributeFilter: ['data-fw', 'data-theme'] })
  panel.addEventListener('input', (e) => {
    delete theme.made
    const t = e.target as HTMLInputElement
    if (t.dataset.hueRange !== undefined) {
      if (theme.hue === null) theme.chroma = followed().chroma
      theme.hue = Number(t.value)
    }
    else if (t.dataset.chroma !== undefined) {
      theme.chroma = Number(t.value)
      if (theme.hue === null) theme.hue = followed().hue
    } else if (t.dataset.radius !== undefined) theme.radius = Number(t.value)
    else return
    save()
  })
  panel.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest('button')
    if (!b) return
    if (b.dataset.hue !== undefined || b.dataset.font !== undefined) delete theme.made
    if (b.dataset.hue !== undefined) theme.hue = b.dataset.hue === '' ? null : Number(b.dataset.hue)
    else if (b.dataset.font !== undefined) theme.font = b.dataset.font || null
    else if (b.hasAttribute('data-tp-reset')) theme = { ...DEFAULT }
    else if (b.hasAttribute('data-tp-copy')) {
      const css = themeCss()
      if (!css) return opts.toast('Change the accent, radius or font first')
      try {
        await navigator.clipboard.writeText(css)
        opts.toast('Copied theme CSS')
      } catch {
        opts.toast('Copy failed')
      }
      return
    } else return
    save()
  })
  const setOpen = (open: boolean) => {
    panel.hidden = !open
    button.setAttribute('aria-expanded', String(open))
  }
  button.addEventListener('click', () => setOpen(panel.hidden))
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false)
      button.focus()
    }
  })
  addEventListener('pointerdown', (e) => {
    if (!panel.hidden && !panel.contains(e.target as Node) && !button.contains(e.target as Node)) setOpen(false)
  })
}
