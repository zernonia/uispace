// Page heroes (public/hero/<slug>.svg, from tools/anatomy/heroes.mjs): inlined so the site's
// CSS colours them and plays their hover animation. The band keeps its size while it loads.
const cache = new Map<string, Promise<string>>()

export function setupHero(root: HTMLElement) {
  for (const band of root.querySelectorAll<HTMLElement>('.hero-band[data-hero-src]')) {
    const art = band.querySelector<HTMLElement>('.hero-art')
    const src = band.dataset.heroSrc!
    if (!art || art.firstElementChild) continue
    if (!cache.has(src)) cache.set(src, fetch(src).then((r) => (r.ok ? r.text() : '')).catch(() => ''))
    cache.get(src)!.then((svg) => { if (svg.startsWith('<svg') && !art.firstElementChild) art.innerHTML = svg })
  }
}
