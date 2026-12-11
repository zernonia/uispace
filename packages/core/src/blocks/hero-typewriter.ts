// A hero whose headline types its last word, with a scrambled badge and the logos scrolling
// underneath.
import { define } from '../define'

type Options = { heading?: string; subheading?: string; lead: string; words: string[]; badge?: string; logos?: string[]; primary?: string; secondary?: string; onAction?: (e: { action: 'primary' | 'secondary' }) => void }

export function createHeroTypewriter(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'lead', 'words', 'badge', 'logos', 'primary', 'secondary'],
    defaults: { badge: 'New in 1.0', logos: [], primary: 'Get started', secondary: 'See components' },
    reveal: 0.1,
    view: (p) => ({ heading: p.heading ?? '', subheading: p.subheading ?? '', lead: p.lead ?? '', words: p.words ?? [], badge: p.badge ?? '', logos: p.logos ?? [], primary: p.primary ?? '', secondary: p.secondary ?? '' }),
    actions: (ctx) => ({ action(action: 'primary' | 'secondary') { ctx.emit('action', { action }) } }),
  })
}
