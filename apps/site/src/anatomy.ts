// The anatomy drawing: an SVG wireframe of the component with a label and leader line to each
// part, drawn ahead of time by scripts/anatomy.mjs (public/anatomy/<slug>.svg). Loaded as it
// nears the screen, it draws in once; hovering a label (or its number in the list below, on
// narrow screens) lights its part. Its colours come from the site's theme and accent.

export function setupAnatomy(root: ParentNode) {
  for (const fig of root.querySelectorAll<HTMLElement>('.anatomy-map[data-anatomy-src]')) {
    const wrap = fig.closest<HTMLElement>('.anatomy-wrap')!
    const art = fig.querySelector<HTMLElement>('.anatomy-art')!
    const legend = wrap.querySelector<HTMLOListElement>('.anatomy-legend')!

    const light = (part: string | null) => {
      for (const e of wrap.querySelectorAll('.on')) e.classList.remove('on')
      if (part) for (const e of wrap.querySelectorAll(`[data-part="${CSS.escape(part)}"]`)) e.classList.add('on')
    }
    const hover = (e: Event) => light((e.target as Element).closest<HTMLElement | SVGElement>('[data-part]')?.dataset.part ?? null)
    art.addEventListener('pointerover', hover)
    art.addEventListener('pointerleave', () => light(null))
    legend.addEventListener('pointerover', hover)
    legend.addEventListener('pointerleave', () => light(null))

    const load = async () => {
      const res = await fetch(fig.dataset.anatomySrc!).catch(() => null)
      if (!res?.ok) {
        wrap.hidden = true
        return
      }
      art.innerHTML = await res.text()
      // The names again, numbered like the markers, for narrow screens.
      legend.replaceChildren(...[...art.querySelectorAll<SVGTextElement>('.a-label')].map((t) => {
        const li = document.createElement('li')
        li.dataset.part = t.dataset.part
        li.innerHTML = `<b>${t.dataset.n}</b>`
        li.append(t.textContent ?? '')
        return li
      }))
      // Narrow screens show only the component (numbered), so the svg crops off the label gutters.
      const svg = art.querySelector('svg')!
      const wide = svg.getAttribute('viewBox')!, narrow = svg.dataset.narrow
      const { aspectRatio, maxWidth } = art.style
      const fit = () => {
        const small = !!narrow && wrap.clientWidth <= 560
        const box = small ? narrow : wide
        const [, , w, h] = box.split(' ').map(Number)
        svg.setAttribute('viewBox', box)
        art.style.aspectRatio = small ? `${w} / ${h}` : aspectRatio
        art.style.maxWidth = small ? '' : maxWidth
        // Markers keep one size on screen, however much the drawing is scaled.
        requestAnimationFrame(() => svg.style.setProperty('--ms', String(w / Math.max(1, svg.getBoundingClientRect().width))))
      }
      fit()
      new ResizeObserver(fit).observe(wrap)
      requestAnimationFrame(() => fig.setAttribute('data-drawn', ''))
    }
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      void load()
    }, { rootMargin: '300px' })
    seen.observe(fig)
  }
}
