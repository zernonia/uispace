// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open
// to add a new one.
import { define } from '../define'
import { ownEscape } from '../escape'

export interface Reaction { emoji: string; label: string; count: number; mine?: boolean }
type Options = { reactions: Reaction[]; palette?: { emoji: string; label: string }[]; onReact?: (e: { emoji: string; on: boolean }) => void }

const PALETTE = [{ emoji: '👍', label: 'Thumbs up' }, { emoji: '❤️', label: 'Heart' }, { emoji: '🎉', label: 'Party' }, { emoji: '😂', label: 'Laugh' }, { emoji: '👀', label: 'Eyes' }, { emoji: '🚀', label: 'Rocket' }]

export function createReactionBar(options: Options) {
  return define(options, {
    props: ['reactions', 'palette'],
    local: { mine: null as string[] | null, added: [] as Reaction[], open: false, last: '' },
    view: (p, l) => {
      const base = [...(p.reactions ?? []), ...l.added.filter((a) => !(p.reactions ?? []).some((r) => r.emoji === a.emoji))]
      const mine = l.mine ?? base.filter((r) => r.mine).map((r) => r.emoji)
      const pills = base.map((r, i) => {
        const was = !!r.mine, on = mine.includes(r.emoji)
        const count = r.count + (on && !was ? 1 : 0) - (!on && was ? 1 : 0)
        return { ...r, i, on, count, aria: `${r.label}: ${count}`, bump: l.last === r.emoji }
      }).filter((r) => r.count > 0)
      return { pills, open: l.open, palette: (p.palette ?? PALETTE).map((x, i) => ({ ...x, i })) }
    },
    actions: (ctx) => {
      const toggle = (emoji: string, label?: string) => {
        const l = ctx.local()
        const all = [...(ctx.props().reactions ?? []), ...l.added]
        const mine = l.mine ?? all.filter((r) => r.mine).map((r) => r.emoji)
        const on = !mine.includes(emoji)
        const added = all.some((r) => r.emoji === emoji) ? l.added : [...l.added, { emoji, label: label ?? emoji, count: 0 }]
        ctx.update({ mine: on ? [...mine, emoji] : mine.filter((e) => e !== emoji), added, open: false, last: on ? emoji : '' })
        ctx.emit('react', { emoji, on })
      }
      return {
        toggle: (emoji: string) => toggle(emoji),
        pick: (emoji: string, label: string) => toggle(emoji, label),
        /** Opens or closes the picker; with no argument, toggles it. */
        picker(open?: boolean) {
          const next = open ?? !ctx.local().open
          if (next !== ctx.local().open) ctx.update({ open: next })
        },
      }
    },
    mount: () => ownEscape(),
  })
}
