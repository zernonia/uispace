// Sidebar groups open and close with motion: the list grows to its height while its links slide in
// one after another, and folds away the same way. Native <details> stays the source of truth
// (keyboard, search filtering, no-JS); only a click on a summary is animated.
import { animate, stagger } from 'animejs'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const running = new WeakMap<HTMLDetailsElement, { cancel: () => void }>()

export function animateSideGroups(side: HTMLElement) {
  side.addEventListener('click', (e) => {
    const summary = (e.target as Element).closest('.side-group > summary')
    if (!summary || reduced()) return
    const group = summary.parentElement as HTMLDetailsElement
    const list = group.querySelector<HTMLElement>('.side-items')
    if (!list) return
    e.preventDefault()
    running.get(group)?.cancel()
    const opening = !group.open
    const items = [...list.querySelectorAll<HTMLElement>('.side-item:not([hidden])')]
    const from = opening ? 0 : list.offsetHeight
    if (opening) group.open = true
    const to = opening ? list.offsetHeight : 0
    list.style.overflow = 'clip'
    // Long groups (fifty links) stagger only the ones that show; the rest arrive with the last.
    const visible = items.slice(0, 14)
    const height = animate(list, {
      height: [from, to],
      duration: opening ? Math.min(520, 240 + to * 0.25) : 260,
      ease: opening ? 'outExpo' : 'inOutQuad',
      onComplete: () => {
        list.style.height = list.style.overflow = ''
        if (!opening) group.open = false
        running.delete(group)
      },
    })
    const links = animate(visible, opening
      ? { opacity: [0, 1], translateX: [-10, 0], duration: 380, delay: stagger(22, { start: 40 }), ease: 'outCubic' }
      : { opacity: [1, 0], translateX: [0, -6], duration: 180, delay: stagger(8, { from: 'last' }), ease: 'inQuad' })
    const clear = () => { for (const i of visible) i.style.opacity = i.style.transform = '' }
    links.then?.(() => { if (opening) clear() })
    running.set(group, {
      cancel: () => {
        height.cancel()
        links.cancel()
        clear()
        list.style.height = list.style.overflow = ''
      },
    })
  })
}
