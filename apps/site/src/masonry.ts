// The Forms page's wall of controls, as masonry: cards of any height in even columns, with nothing
// under a short one. Which column a card is in is worked out once per number of columns (tallest
// first, each into the shortest column, then trades that level the bottoms); after that a card
// that grows only moves the ones below it, so typing never sends a card across the wall.
const GAP = 14
const MIN = 256

export function mountMasonry(wall: HTMLElement): () => void {
  const cards = [...wall.children] as HTMLElement[]
  let columns = 0
  let column: number[] = []
  let frame = 0
  let quiet = 0

  const place = () => {
    const at = Array<number>(columns).fill(1)
    cards.forEach((card, i) => {
      const span = Math.ceil(card.offsetHeight) + GAP
      const c = column[i]
      card.style.gridColumn = String(c + 1)
      card.style.gridRow = `${at[c]} / span ${span}`
      at[c] += span
    })
  }
  const assign = () => {
    wall.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`
    const height = cards.map((c) => c.offsetHeight)
    const total = Array<number>(columns).fill(0)
    column = []
    for (const i of cards.map((_, i) => i).sort((a, b) => height[b] - height[a])) {
      const c = total.indexOf(Math.min(...total))
      column[i] = c
      total[c] += height[i] + GAP
    }
    // Then trade cards between the longest and the shortest column while that brings them closer.
    for (let round = 0; round < 40; round++) {
      const long = total.indexOf(Math.max(...total)), short = total.indexOf(Math.min(...total))
      const apart = total[long] - total[short]
      let best = apart, pick: [number, number] | undefined
      const of = (c: number) => cards.map((_, i) => i).filter((i) => column[i] === c)
      for (const a of of(long)) for (const b of [-1, ...of(short)]) {
        const moved = b < 0 ? height[a] + GAP : height[a] - height[b]
        if (moved > 0 && Math.abs(apart - 2 * moved) < best - 1) best = Math.abs(apart - 2 * moved), pick = [a, b]
      }
      if (!pick) break
      const [a, b] = pick, moved = b < 0 ? height[a] + GAP : height[a] - height[b]
      column[a] = short
      if (b >= 0) column[b] = long
      total[long] -= moved
      total[short] += moved
    }
    place()
  }
  const update = () => {
    frame = 0
    if (!wall.clientWidth) return
    const fit = Math.max(1, Math.min(3, Math.floor((wall.clientWidth + GAP) / (MIN + GAP))))
    // Until the cards have settled (fonts, late parts), the columns are still being chosen.
    if (fit !== columns || !wall.hasAttribute('data-ready')) {
      columns = fit
      assign()
    } else place()
  }
  const settle = () => {
    clearTimeout(quiet)
    quiet = window.setTimeout(() => wall.setAttribute('data-ready', ''), 180)
  }
  const watch = new ResizeObserver(() => {
    frame ||= requestAnimationFrame(update)
    if (!wall.hasAttribute('data-ready')) settle()
  })
  wall.setAttribute('data-masonry', '')
  watch.observe(wall)
  cards.forEach((c) => watch.observe(c))
  update()
  settle()
  // Whatever keeps moving, the wall is shown.
  const latest = setTimeout(() => wall.setAttribute('data-ready', ''), 1500)

  return () => {
    watch.disconnect()
    cancelAnimationFrame(frame)
    clearTimeout(quiet)
    clearTimeout(latest)
  }
}
