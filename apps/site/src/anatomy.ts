// The anatomy map: the live component in a framed stage, with a label for each part and a
// leader line from the label to the part (as in Ark UI's docs). The parts come from the
// component's anatomy (render.ts lists their data-slot names); what is drawn is measured on the
// mounted component, so it follows the real layout in every framework and redraws when it moves.

const SVG = 'http://www.w3.org/2000/svg'
const GAP = 30 // least vertical distance between two labels
const PAD = 22 // labels keep this far from the figure's top and bottom
const OUT = 28 // how far a label sits from the component's box
const REDRAW_MS = 1200 // parts that animate (a marquee, a loader) are followed this often
const LEGEND_BELOW = 600 // figures narrower than this list the parts under the component

type Part = { slot: string; name: string; el: Element; box: DOMRect }
type Placed = Part & { side: 'left' | 'right'; y: number }

/** Short names: the component's own prefix goes (`number-ticker-digit` → `digit`); its root is `root`. */
const short = (slot: string, root: string) => (slot === root ? 'root' : slot.startsWith(`${root}-`) ? slot.slice(root.length + 1) : slot).replace(/-/g, ' ')

/** Spread labels on one side so none overlaps: each keeps as close to its part as it can. */
function spread(list: Placed[], top: number, bottom: number) {
  list.sort((a, b) => a.y - b.y)
  for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + GAP : top)
  for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i < list.length - 1 ? list[i + 1].y - GAP : bottom)
  for (let i = 0; i < list.length; i++) list[i].y = Math.max(list[i].y, i ? list[i - 1].y + GAP : top)
}

export function setupAnatomy(root: ParentNode) {
  for (const fig of root.querySelectorAll<HTMLElement>('.anatomy-map')) {
    const live = fig.querySelector<HTMLElement>('.anatomy-live')!
    const svg = fig.querySelector<SVGSVGElement>('.anatomy-lines')!
    const labels = fig.querySelector<HTMLElement>('.anatomy-labels')!
    const rootSlot = fig.dataset.anatomyRoot!
    const slots = (fig.dataset.anatomy ?? '').split(' ').filter(Boolean)
    let shown = false
    let timer = 0
    let lastKey = ''

    // Label widths, measured in the labels' own font.
    let ctx: CanvasRenderingContext2D | null = null
    const measure = (text: string) => {
      if (!ctx) {
        ctx = document.createElement('canvas').getContext('2d')
        const probe = document.createElement('span')
        probe.className = 'anatomy-label'
        labels.append(probe)
        if (ctx) ctx.font = getComputedStyle(probe).font
        probe.remove()
      }
      return (ctx?.measureText(text).width ?? text.length * 8) + 8
    }

    const find = (): Part[] => {
      const parts: Part[] = []
      // Parts are clipped to the component's own box: a reel or a track can run on past what
      // shows of it.
      const rootEl = live.querySelector(`[data-slot="${rootSlot}"]`)
      const clip = rootEl?.getBoundingClientRect()
      for (const slot of slots) {
        // The first visible match: a list's parts are labelled once.
        for (const el of live.querySelectorAll(`[data-slot="${slot}"]`)) {
          if (getComputedStyle(el).visibility === 'hidden') continue
          let r = el.getBoundingClientRect()
          if (clip && el !== rootEl) {
            const x0 = Math.max(r.left, clip.left), y0 = Math.max(r.top, clip.top)
            const x1 = Math.min(r.right, clip.right), y1 = Math.min(r.bottom, clip.bottom)
            r = new DOMRect(x0, y0, x1 - x0, y1 - y0)
          }
          if (r.width > 2 && r.height > 2) {
            parts.push({ slot, name: short(slot, rootSlot), el, box: r })
            break
          }
        }
      }
      return parts
    }

    const drawLegend = (parts: Part[], f: DOMRect) => {
      svg.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`)
      svg.replaceChildren()
      labels.replaceChildren()
      const taken: [number, number][] = []
      parts.forEach((p, i) => {
        const b = { l: p.box.left - f.left, r: p.box.right - f.left, t: p.box.top - f.top, b: p.box.bottom - f.top }
        if (p.slot === rootSlot) {
          const rect = document.createElementNS(SVG, 'rect')
          rect.setAttribute('x', String(b.l - 6)); rect.setAttribute('y', String(b.t - 6))
          rect.setAttribute('width', String(b.r - b.l + 12)); rect.setAttribute('height', String(b.b - b.t + 12))
          rect.setAttribute('rx', '8')
          rect.setAttribute('class', 'anatomy-root')
          svg.prepend(rect)
        }
        // A numbered marker at the part's top-left corner, nudged off any marker already there.
        let x = p.slot === rootSlot ? b.l - 6 : b.l + 2, y = p.slot === rootSlot ? b.t - 6 : b.t + 2
        while (taken.some(([tx, ty]) => Math.hypot(tx - x, ty - y) < 15)) x += 15
        taken.push([x, y])
        const g = document.createElementNS(SVG, 'g')
        g.setAttribute('class', 'anatomy-marker')
        g.style.setProperty('--i', String(i))
        g.dataset.part = p.slot
        const c = document.createElementNS(SVG, 'circle')
        c.setAttribute('cx', String(x)); c.setAttribute('cy', String(y)); c.setAttribute('r', '7')
        const t = document.createElementNS(SVG, 'text')
        t.setAttribute('x', String(x)); t.setAttribute('y', String(y + 3)); t.setAttribute('text-anchor', 'middle')
        t.textContent = String(i + 1)
        g.append(c, t)
        svg.append(g)
        const label = document.createElement('span')
        label.className = 'anatomy-label legend'
        label.dataset.part = p.slot
        label.title = `data-slot="${p.slot}"`
        label.style.setProperty('--i', String(i))
        label.innerHTML = `<b>${i + 1}</b>`
        label.append(p.name)
        labels.append(label)
      })
      if (!shown) {
        shown = true
        delete fig.dataset.still
        fig.dataset.drawn = ''
        window.setTimeout(() => { if (shown) fig.dataset.still = '' }, 1600)
      }
    }

    const draw = () => {
      if (!fig.isConnected || !live.dataset.mounted) return
      const parts = find()
      const f = fig.getBoundingClientRect()
      const key = parts.map((p) => `${p.slot}:${Math.round(p.box.x - f.x)},${Math.round(p.box.y - f.y)},${Math.round(p.box.width)},${Math.round(p.box.height)}`).join('|') + `|${Math.round(f.width)}`
      if (key === lastKey) return
      lastKey = key
      // Fewer than two parts on show (an overlay renders its content elsewhere, or is closed):
      // no map; the parts tree below still lists them.
      const wrap = fig.closest<HTMLElement>('.anatomy-wrap') ?? fig
      wrap.hidden = parts.length < 2
      if (wrap.hidden) return
      const rootPart = parts.find((p) => p.slot === rootSlot)
      if (fig.dataset.mode === 'legend') {
        drawLegend(parts, f)
        return
      }
      // The component's own box, which labels sit outside of.
      const all = parts.map((p) => p.box)
      const cx0 = Math.min(...all.map((b) => b.left)) - f.left
      const cx1 = Math.max(...all.map((b) => b.right)) - f.left
      const mid = (cx0 + cx1) / 2
      // Each part to the side it is nearer; then even the sides out if one has most of them.
      const placed: Placed[] = parts.filter((p) => p !== rootPart).map((p) => {
        const c = p.box.left + p.box.width / 2 - f.left
        return { ...p, side: c < mid ? 'left' : 'right', y: p.box.top + p.box.height / 2 - f.top }
      })
      const side = (s: 'left' | 'right') => placed.filter((p) => p.side === s)
      while (Math.abs(side('left').length - side('right').length) > 1) {
        const from = side('left').length > side('right').length ? 'left' : 'right'
        // Move the part whose centre is nearest the middle.
        const move = side(from).sort((a, b) => Math.abs(a.box.left + a.box.width / 2 - f.left - mid) - Math.abs(b.box.left + b.box.width / 2 - f.left - mid))[0]
        move.side = from === 'left' ? 'right' : 'left'
      }
      // The root's label goes top left, on its outline.
      if (rootPart) placed.unshift({ ...rootPart, side: 'left', y: rootPart.box.top - f.top + 10 })
      const H = f.height
      spread(side('left'), PAD, H - PAD)
      spread(side('right'), PAD, H - PAD)

      // Labels' inner edges: just outside the component, but never so close to the figure's
      // edge that the longest label on that side would be cut off.
      const widest = (s: 'left' | 'right') => Math.max(0, ...side(s).map((p) => measure(p.name)))
      const lx = Math.max(cx0 - OUT, widest('left') + 18)
      const rx = Math.min(cx1 + OUT, f.width - widest('right') - 18)
      // Lines whose part lies further from the label column bend further in.
      const sideIndex = new Map<Placed, number>()
      for (const s of ['left', 'right'] as const) {
        side(s).sort((a, b) => (s === 'left' ? a.box.left - b.box.left : b.box.right - a.box.right)).forEach((p, i) => sideIndex.set(p, i))
      }
      if (rootPart) sideIndex.set(placed[0], 0)
      svg.setAttribute('viewBox', `0 0 ${f.width} ${H}`)
      svg.replaceChildren()
      labels.replaceChildren()
      placed.forEach((p, i) => {
        const b = { l: p.box.left - f.left, r: p.box.right - f.left, t: p.box.top - f.top, b: p.box.bottom - f.top }
        const isRoot = p.slot === rootSlot
        // Where the line meets the part: its near edge, at the label's height when it can.
        const ty = isRoot ? b.t : Math.min(Math.max(p.y, b.t + 4), b.b - 4)
        const tx = p.side === 'left' ? b.l : b.r
        const sx = p.side === 'left' ? lx : rx
        // Each line on a side bends at its own x, so lines never run together.
        const k = sideIndex.get(p)! * 6
        const elbow = p.side === 'left' ? Math.min(lx + 10 + k, tx - 6) : Math.max(rx - 10 - k, tx + 6)
        const path = document.createElementNS(SVG, 'path')
        path.setAttribute('d', Math.abs(ty - p.y) < 1.5 ? `M${sx} ${p.y}H${tx}` : `M${sx} ${p.y}H${elbow}V${ty}H${tx}`)
        path.setAttribute('class', 'anatomy-line')
        path.style.setProperty('--i', String(i))
        path.dataset.part = p.slot
        svg.append(path)
        const dot = document.createElementNS(SVG, 'circle')
        dot.setAttribute('cx', String(tx)); dot.setAttribute('cy', String(ty)); dot.setAttribute('r', '3')
        dot.setAttribute('class', 'anatomy-dot')
        dot.style.setProperty('--i', String(i))
        dot.dataset.part = p.slot
        svg.append(dot)
        if (isRoot) {
          const rect = document.createElementNS(SVG, 'rect')
          rect.setAttribute('x', String(b.l - 8)); rect.setAttribute('y', String(b.t - 8))
          rect.setAttribute('width', String(b.r - b.l + 16)); rect.setAttribute('height', String(b.b - b.t + 16))
          rect.setAttribute('rx', '10')
          rect.setAttribute('class', 'anatomy-root')
          svg.prepend(rect)
        }
        const label = document.createElement('span')
        label.className = `anatomy-label ${p.side}`
        label.textContent = p.name
        label.dataset.part = p.slot
        label.title = `data-slot="${p.slot}"`
        label.style.setProperty('--i', String(i))
        label.style.top = `${p.y}px`
        if (p.side === 'left') label.style.right = `${f.width - lx + 8}px`
        else label.style.left = `${rx + 8}px`
        labels.append(label)
      })
      // The first drawing animates in; later ones (it moved, resized) just appear.
      if (!shown) {
        shown = true
        delete fig.dataset.still
        fig.dataset.drawn = ''
        window.setTimeout(() => { if (shown) fig.dataset.still = '' }, 1600)
      }
    }

    // Hovering a label (or its line) lights its part.
    const highlight = (slot: string | null) => {
      fig.querySelector('.anatomy-hit')?.remove()
      for (const e of fig.querySelectorAll('[data-part].on')) e.classList.remove('on')
      if (!slot) return
      for (const e of fig.querySelectorAll(`[data-part="${slot}"]`)) e.classList.add('on')
      const part = find().find((p) => p.slot === slot)
      if (!part) return
      const f = fig.getBoundingClientRect()
      const hit = document.createElement('span')
      hit.className = 'anatomy-hit'
      Object.assign(hit.style, { left: `${part.box.left - f.left - 3}px`, top: `${part.box.top - f.top - 3}px`, width: `${part.box.width + 6}px`, height: `${part.box.height + 6}px` })
      fig.append(hit)
    }
    labels.addEventListener('pointerover', (e) => highlight((e.target as Element).closest<HTMLElement>('[data-part]')?.dataset.part ?? null))
    labels.addEventListener('pointerleave', () => highlight(null))

    // A component wider or taller than the room between the label columns is scaled to fit.
    // Narrow figures (phones) number the parts and list them below instead: side labels would
    // leave the component no room.
    const legend = () => fig.getBoundingClientRect().width < LEGEND_BELOW
    const fit = () => {
      fig.dataset.mode = legend() ? 'legend' : 'lines'
      const frame = live.querySelector<HTMLElement>(':scope > .frame')
      if (!frame) return
      frame.style.scale = ''
      frame.style.width = ''
      frame.style.maxWidth = ''
      frame.style.justifySelf = ''
      frame.style.marginLeft = ''
      const cs = getComputedStyle(live)
      const roomW = live.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const roomH = 520
      // Content wider than the frame (a chart drawn at a set width): the frame takes its width,
      // so scaling from the centre keeps it centred.
      const natural = Math.max(frame.scrollWidth, frame.offsetWidth, 1)
      if (natural > frame.offsetWidth + 1) {
        frame.style.maxWidth = 'none'
        frame.style.width = `${natural}px`
      }
      // Measured again: a fluid component grows into the wider frame.
      const wide = Math.max(frame.scrollWidth, frame.offsetWidth, 1)
      const k = Math.min(1, roomW / wide, roomH / Math.max(frame.offsetHeight, 1))
      if (k < 0.99) frame.style.scale = String(k)
      // Wider than its column: a grid doesn't centre it, so place it so its middle is the
      // column's middle (it scales about its centre).
      if (wide > roomW) {
        frame.style.justifySelf = 'start'
        frame.style.marginLeft = `${(roomW - wide) / 2}px`
      }
      // The figure's height follows the scaled component.
      live.style.marginBlock = k < 0.99 ? `${(-frame.offsetHeight * (1 - k)) / 2}px` : ''
    }

    // Draw once the component has mounted and settled (springs, fonts), again whenever it is
    // re-mounted (another framework) or the figure resizes, and on a slow beat while on screen.
    const settle = () => {
      lastKey = ''
      window.setTimeout(() => { fit(); draw() }, 700)
    }
    new MutationObserver(() => {
      if (live.dataset.mounted) {
        delete fig.dataset.drawn
        shown = false
        settle()
      }
    }).observe(live, { attributes: true, attributeFilter: ['data-mounted'] })
    new ResizeObserver(() => { lastKey = ''; if (live.dataset.mounted) fit(); draw() }).observe(fig)
    new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (entry.isIntersecting) timer = window.setInterval(draw, REDRAW_MS)
    }).observe(fig)
    if (live.dataset.mounted) settle()
  }
}
