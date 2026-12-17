// A feedback form: how it felt (five faces), what it was about, a note, and Send; it thanks
// you once sent.
import { define } from '../define'
import type { ToggleOption } from '../components/toggle-group'
export type { ToggleOption }

type Options = { heading?: string; subheading?: string; topics: ToggleOption[]; onSend?: (e: { mood: number; topics: string[]; note: string }) => void }

const MOODS = [{ e: '😞', l: 'Awful' }, { e: '🙁', l: 'Not great' }, { e: '😐', l: 'Okay' }, { e: '🙂', l: 'Good' }, { e: '🤩', l: 'Loved it' }]

export function createFeedbackForm(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'topics'],
    local: { mood: -1, topics: [] as string[], sent: false, note: '' },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      topics: p.topics ?? [],
      picked: l.topics,
      moodPick: l.mood == null ? null : String(l.mood),
      moods: MOODS.map((m, i) => ({ id: String(i), i, e: m.e, label: m.l, on: i === l.mood })),
      moodText: l.mood >= 0 ? MOODS[l.mood].l : 'Pick a face',
      canSend: l.mood >= 0,
      sent: l.sent,
    }),
    actions: (ctx) => ({
      mood(i: number | string) { ctx.update({ mood: Number(i) }) },
      topics(v: string[]) { ctx.update({ topics: v }) },
      send(note: string) {
        const l = ctx.local()
        if (l.mood < 0) return
        ctx.update({ sent: true, note })
        ctx.emit('send', { mood: l.mood + 1, topics: l.topics, note })
      },
      again() { ctx.update({ sent: false, mood: -1, topics: [] }) },
    }),
    mount(el, _ctx, actions) {
      const form = el?.querySelector('form')
      const onSubmit = (e: Event) => { e.preventDefault(); actions.send(form?.querySelector('textarea')?.value.trim() ?? '') }
      form?.addEventListener('submit', onSubmit)
      return () => form?.removeEventListener('submit', onSubmit)
    },
  })
}
