export const cards = [
  { id: 'selection', title: 'Selection area', tag: 'Ported from viselect', color: '#1240e0', body: 'Drag to select items in any container. One core, five adapters.' },
  { id: 'glass', title: 'Liquid glass', tag: 'Ported from glisse', color: '#ff5a3c', body: 'Refraction and blur as a behaviour, styled with CSS variables.' },
  { id: 'motion', title: 'Motion', tag: 'Built on anime.js', color: '#0f9d76', body: 'initial, animate, exit, gestures and shared layout in every framework.' },
]

const texts = ['Build passed on main', 'New sponsor on Open Collective', 'Svelte adapter published', 'Issue #214 closed', 'Release 0.2.0 drafted', 'Docs deployed']
// One counter per demo, so every framework shows the same notifications.
export function notesFactory() {
  let n = 0
  const make = () => ({ id: ++n, text: texts[n % texts.length] })
  return { make, initial: () => [make(), make(), make()] }
}

export const basics = (rotated: boolean) => ({
  initial: { opacity: 0, scale: 0.4, rotate: -90 },
  animate: { opacity: 1, scale: 1, rotate: rotated ? 180 : 0 },
  whileHover: { scale: 1.08 },
  whilePress: { scale: 0.9 },
  transition: { type: 'spring' as const, stiffness: 220, damping: 12 },
})

export const noteMotion = {
  initial: { opacity: 0, x: -28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 48 },
  transition: { duration: 420, ease: 'outExpo' },
  layoutSiblings: true,
}
