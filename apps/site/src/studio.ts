// The theme studio's page (docs-studio.ts): reads the choices, dresses the two previews, and keeps
// the theme in the address so it can be shared.
import { FONTS, PRESETS, START, brand, cssOf, decode, encode, promptOf, toHex, toLch, vars, type Made } from './theme-make'
import { OWN_CARD, VIEWS } from './docs-studio'
import { setSiteTheme, siteTheme } from './theme-panel'

type Seg = HTMLElement & { value: string | null }
export function mountStudio(view: HTMLElement, o: { mount: (el: HTMLElement, slug: string, bucket: (() => void)[]) => Promise<void>; toast: (s: string) => void }) {
  const root = view.querySelector<HTMLElement>('[data-ts]')!
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const stages = [...root.querySelectorAll<HTMLElement>('[data-studio]')]
  const hex = $<HTMLInputElement>('[data-ts-hex]'), pick = $<HTMLInputElement>('[data-ts-pick]')
  const segs = Object.fromEntries(['neutral', 'shadow', 'density', 'chart', 'view', 'scheme'].map((k) => [k, $(`[data-ts-${k}]`).closest('ui-segmented-control') as Seg]))
  let t: Made = decode(location.hash.slice(1))
  let set: string[] = []

  const dress = () => {
    const next = vars(t)
    for (const s of stages) {
      for (const k of set) s.style.removeProperty(k)
      for (const [k, v] of next) s.style.setProperty(k, v)
      // These three aren't declared again for a pane, so the site's own would show through.
      s.style.setProperty('--us-focus', 'var(--ui-primary)')
      s.style.setProperty('--us-focus-soft', 'var(--ui-ring)')
      s.style.setProperty('--us-motion-scale', String(t.speed))
      if (t.bounce === null) s.style.setProperty('--us-motion-bounce', 'initial')
    }
    set = next.map(([k]) => k)
  }

  const show = () => {
    dress()
    const b = brand(t)
    if (document.activeElement !== hex) hex.value = `#${t.color}`
    hex.removeAttribute('aria-invalid')
    pick.value = `#${t.color}`
    const off = !t.exact && b.changed >= 1
    $('[data-ts-note]').textContent = b.bright
      ? 'A bright colour: words on it are dark.'
      : off ? `Made a little darker, to #${toHex(b.day)}, so white words on it can be read.`
        : t.exact && toLch(t.color)[0] - brand({ ...t, exact: false }).day[0] > 0.01 ? 'White words on this colour are hard to read.' : 'White words on this colour read well.'
    $('[data-ts-exact-row]').hidden = !(off || t.exact)
    $<HTMLInputElement>('[data-ts-exact]').checked = t.exact
    for (const k of ['neutral', 'shadow', 'density', 'chart'] as const) if (segs[k].value !== t[k]) segs[k].value = t[k]
    for (const k of ['radius', 'speed', 'bounce'] as const) $<HTMLInputElement>(`[data-ts-range="${k}"]`).value = String(t[k] ?? 0.2)
    $('[data-ts-out="radius"]').textContent = `${t.radius}px`
    $('[data-ts-out="speed"]').textContent = t.speed === 1 ? 'as designed' : t.speed < 1 ? `${Math.round((1 / t.speed) * 10) / 10}× faster` : `${Math.round(t.speed * 10) / 10}× slower`
    $('[data-ts-out="bounce"]').textContent = t.bounce === null ? 'as designed' : t.bounce === 0 ? 'none' : `${Math.round(t.bounce * 100)}%`
    const code = encode(t)
    for (const f of root.querySelectorAll<HTMLElement>('[data-ts-font]')) f.setAttribute('aria-pressed', String(f.dataset.tsFont === t.font))
    for (const p of root.querySelectorAll<HTMLElement>('[data-ts-preset]')) p.setAttribute('aria-pressed', String(encode(decode(p.dataset.tsPreset!)) === code))
    const used = siteTheme()
    const site = $('[data-ts-site]')
    site.setAttribute('aria-pressed', String(used !== null))
    site.querySelector('span')!.textContent = used === null ? 'Use on this site' : 'Stop using on this site'
    if (used !== null && used !== code) setSiteTheme(code, vars(t))
  }
  let later = 0
  const change = (to: Partial<Made>) => {
    t = { ...t, ...to }
    show()
    // The address follows once a drag has settled (browsers limit how often it may change).
    clearTimeout(later)
    later = window.setTimeout(() => history.replaceState(history.state, '', encode(t) ? `#${encode(t)}` : location.pathname), 250)
  }

  // ---------------------------------------------------------------- the previews

  let stops: (() => void)[] = []
  let turn = 0
  let now = 'parts'
  const empty = () => { for (const f of stops.splice(0)) f() }
  const scheme = () => $('[data-ts-stages]').dataset.show!
  async function fill() {
    const mine = ++turn
    empty()
    const slugs = VIEWS[now]
    for (const s of stages) {
      s.dataset.view = now
      s.replaceChildren(...slugs.map((slug) => Object.assign(document.createElement('div'), { className: 'ts-item' })))
      slugs.forEach((slug, i) => { const el = s.children[i] as HTMLElement; el.dataset.item = slug; el.dataset.natural = ''; el.toggleAttribute('data-bare', OWN_CARD.has(slug)) })
    }
    const panes = stages.filter((s) => scheme() === 'both' || s.dataset.studio === scheme())
    for (let i = 0; i < slugs.length; i++) for (const s of panes) {
      if (mine !== turn) return
      await o.mount(s.children[i] as HTMLElement, slugs[i], stops)
    }
    if (mine !== turn) return
    if (now === 'parts') {
      const { masonry } = await import('@uispace/core/masonry')
      if (mine === turn) for (const s of panes) { const laid = masonry(s, { columnWidth: 272, maxColumns: 3, gap: 14, pack: 'level' }); stops.push(() => laid.destroy()) }
    }
  }

  // ---------------------------------------------------------------- the controls

  for (const k of ['neutral', 'shadow', 'density', 'chart'] as const) segs[k].addEventListener('valuechange', (e) => { const v = (e as CustomEvent<{ value: string }>).detail.value; if (v !== t[k]) change({ [k]: v } as Partial<Made>) })
  segs.view.addEventListener('valuechange', (e) => { now = (e as CustomEvent<{ value: string }>).detail.value; void fill() })
  segs.scheme.addEventListener('valuechange', (e) => { $('[data-ts-stages]').dataset.show = (e as CustomEvent<{ value: string }>).detail.value; void fill() })
  root.addEventListener('input', (e) => {
    const f = e.target as HTMLInputElement
    if (f.dataset.tsRange) change({ [f.dataset.tsRange]: Number(f.value) } as Partial<Made>)
    else if (f === pick) change({ color: f.value.slice(1), exact: false })
    else if (f === hex) {
      let v = f.value.trim().replace(/^#/, '').toLowerCase()
      if (/^[\da-f]{3}$/.test(v)) v = [...v].map((c) => c + c).join('')
      if (/^[\da-f]{6}$/.test(v)) change({ color: v, exact: false })
      else f.setAttribute('aria-invalid', 'true')
    } else if (f.dataset.tsExact !== undefined) change({ exact: f.checked })
  })
  hex.addEventListener('blur', () => { hex.value = `#${t.color}`; hex.removeAttribute('aria-invalid') })

  const file = $<HTMLInputElement>('[data-ts-file]')
  file.addEventListener('change', async () => {
    const f = file.files?.[0]
    file.value = ''
    if (!f) return
    const found = await colours(f).catch(() => [])
    const row = $('[data-ts-found]')
    row.hidden = !found.length
    if (!found.length) return o.toast('No colour found in that picture')
    row.replaceChildren(...found.map((c) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.tsUse = c; b.style.background = `#${c}`; b.setAttribute('aria-label', `Use #${c}`); b.title = `#${c}`; return b }))
    change({ color: found[0], exact: false })
  })

  const copy = async (text: string, said: string) => { try { await navigator.clipboard.writeText(text); o.toast(said) } catch { o.toast('Your browser didn’t allow copying') } }
  const link = () => `${location.origin}/theme-studio/${encode(t) ? `#${encode(t)}` : ''}`
  const click = (e: Event) => {
    const b = (e.target as HTMLElement).closest('button')
    if (!b || b.closest('[data-studio]')) return
    const d = b.dataset
    if (d.tsPreset !== undefined) change(decode(d.tsPreset))
    else if (d.tsFont) change({ font: d.tsFont })
    else if (d.tsUse) change({ color: d.tsUse, exact: false })
    else if (d.tsLogo !== undefined) file.click()
    else if (d.tsReset !== undefined) change({ ...START })
    else if (d.tsShuffle !== undefined) change(surprise())
    else if (d.tsCss !== undefined) void copy(cssOf(t), 'Copied the theme’s CSS')
    else if (d.tsLink !== undefined) void copy(link(), 'Copied the link')
    else if (d.tsPrompt !== undefined) void copy(promptOf(t, link()), 'Copied. Paste it to your agent')
    else if (d.tsSite !== undefined) { setSiteTheme(siteTheme() === null ? encode(t) : null, vars(t)); show() }
  }
  root.addEventListener('click', click)
  // A shared link opened while the page is already here.
  const hash = () => { const next = decode(location.hash.slice(1)); if (encode(next) !== encode(t)) { t = next; show() } }
  addEventListener('hashchange', hash)

  // One pane at a time where there is only room for one.
  if (matchMedia('(max-width: 1380px)').matches) segs.scheme.value = $('[data-ts-stages]').dataset.show = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  show()
  void fill()
  return { stop() { turn++; clearTimeout(later); removeEventListener('hashchange', hash); empty() }, refill: () => void fill() }
}

const any = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]
/** A preset's manners with another colour: random parts rarely go together, these do. */
function surprise(): Made {
  const base = decode(any(PRESETS.slice(1))[2])
  const h = Math.random() * 360
  return { ...base, color: toHex([0.45 + Math.random() * 0.2, 0.1 + Math.random() * 0.12, h]), font: Math.random() < 0.6 ? base.font : any(Object.keys(FONTS)), radius: Math.max(0, Math.min(20, base.radius + any([-2, 0, 0, 2]))) }
}

/** The strongest colours in a picture, the most used first. It never leaves the browser. */
async function colours(file: File) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const c = Object.assign(document.createElement('canvas'), { width: 96, height: 96 }).getContext('2d', { willReadFrequently: true })!
    c.drawImage(img, 0, 0, 96, 96)
    const px = c.getImageData(0, 0, 96, 96).data
    const bins = new Map<string, { n: number; r: number; g: number; b: number }>()
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 200) continue
      const k = `${px[i] >> 5}${px[i + 1] >> 5}${px[i + 2] >> 5}`
      const b = bins.get(k) ?? { n: 0, r: 0, g: 0, b: 0 }
      b.n++; b.r += px[i]; b.g += px[i + 1]; b.b += px[i + 2]
      bins.set(k, b)
    }
    const all = [...bins.values()].map((b) => { const hex = [b.r, b.g, b.b].map((v) => Math.round(v / b.n).toString(16).padStart(2, '0')).join(''); return { hex, n: b.n, lch: toLch(hex) } })
    const out: typeof all = []
    // White and near-greys are the paper, not the brand, unless there is nothing else.
    const strong = all.filter((a) => a.lch[1] > 0.05)
    for (const a of (strong.length ? strong : all.filter((x) => x.lch[0] < 0.9)).sort((p, q) => q.n * (q.lch[1] + 0.05) - p.n * (p.lch[1] + 0.05))) {
      if (out.every((x) => Math.abs(x.lch[0] - a.lch[0]) > 0.12 || Math.abs(((x.lch[2] - a.lch[2] + 540) % 360) - 180) > 22)) out.push(a)
      if (out.length === 5) break
    }
    return out.map((a) => a.hex)
  } finally { URL.revokeObjectURL(url) }
}
