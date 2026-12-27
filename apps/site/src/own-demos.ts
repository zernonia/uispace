// The live pictures on the Map and Scene functions pages (docs-core.ts): the files in
// apps/playground/src/own, run as printed. Loaded when one of those pages opens.
export function mountOwnDemos(root: HTMLElement): () => void {
  const stops: (() => void)[] = []
  let gone = false
  const scene = async (name: string, load: () => Promise<{ mount(el: HTMLElement): void; destroy(): void }>) => {
    const el = root.querySelector<HTMLElement>(`[data-own="${name}"]`)
    if (!el) return
    const made = await load()
    if (gone) return
    made.mount(el)
    stops.push(() => made.destroy())
  }
  void scene('ripples', async () => (await import('../../playground/src/own/ripples')).createRipples())
  void scene('sunflower', async () => (await import('../../playground/src/own/sunflower')).createSunflower())

  const map = root.querySelector<HTMLElement>('[data-own="day-night"]')
  if (map) void Promise.all([import('../../playground/src/own/day-night'), import('../../playground/src/animated/countries')]).then(([{ dayNight }, geo]) => {
    if (gone) return
    const show = dayNight(map.querySelector<HTMLElement>('.own-map-plot')!, geo.default as never)
    const range = map.querySelector('input')!
    const label = map.querySelector('[data-own-time]')!
    const time = new Intl.DateTimeFormat(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })
    const draw = () => {
      const hours = Number(range.value)
      const at = new Date(Date.now() + hours * 36e5)
      show(at)
      label.textContent = hours ? `Day and night, ${time.format(at)} your time` : 'Day and night, right now'
      range.setAttribute('aria-valuetext', hours ? time.format(at) : 'Now')
    }
    draw()
    range.addEventListener('input', draw)
    const minute = setInterval(draw, 60_000)
    stops.push(() => clearInterval(minute))
  })
  return () => {
    gone = true
    stops.forEach((stop) => stop())
  }
}
