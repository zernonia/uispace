// A profile form: editing any field brings up a bar from the bottom with Reset and Save; saving
// flashes a tick. The avatar's colour is picked from swatches.
import { define } from '../define'

export interface Profile { name: string; username: string; email: string; bio?: string; hue?: number; /** A photo for the avatar. */ avatar?: string }
type Options = { profile: Profile; hues?: number[]; onSave?: (e: Profile) => void }
const FIELDS = ['name', 'username', 'email', 'bio'] as const

export function createSettingsProfile(options: Options) {
  let root: HTMLElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  const read = () => Object.fromEntries(FIELDS.map((f) => [f, root?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${f}"]`)?.value ?? ''])) as Record<(typeof FIELDS)[number], string>
  return define(options, {
    props: ['profile', 'hues'],
    defaults: { hues: [250, 160, 25, 330, 200] },
    local: { dirty: false, saved: false, hue: -1, name: '' },
    reveal: 0.15,
    view: (p, l) => {
      const pr = p.profile ?? { name: '', username: '', email: '' }
      const hue = l.hue >= 0 ? l.hue : pr.hue ?? (p.hues ?? [250])[0]
      const name = l.name || pr.name
      return {
        name: pr.name, username: pr.username, email: pr.email, bio: pr.bio ?? '', avatar: pr.avatar ?? '', hue, dirty: l.dirty, saved: l.saved,
        initials: name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(), shown: name,
        huePick: hue == null ? null : String(hue),
        hues: (p.hues ?? []).map((h) => ({ id: String(h), h, on: h === hue, label: `Colour ${h}` })),
      }
    },
    actions: (ctx) => ({
      hue(h: number | string) {
        ctx.update({ hue: Number(h), dirty: true, saved: false })
      },
      reset() {
        const pr = ctx.props().profile
        for (const f of FIELDS) {
          const field = root?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${f}"]`)
          if (field) field.value = (pr as unknown as Record<string, string>)[f] ?? ''
        }
        ctx.update({ dirty: false, hue: -1, name: '' })
      },
      save() {
        const v = read()
        const hue = ctx.local().hue >= 0 ? ctx.local().hue : ctx.props().profile.hue
        ctx.update({ dirty: false, saved: true })
        ctx.emit('save', { ...v, hue })
        clearTimeout(timer)
        timer = setTimeout(() => ctx.update({ saved: false }), 2200)
      },
    }),
    mount(el, ctx, actions) {
      root = el
      // Fill the fields from the profile; from here on they are the user's to edit.
      actions.reset()
      const on = () => ctx.update({ dirty: true, saved: false, name: read().name })
      const submit = (e: Event) => e.preventDefault()
      el?.addEventListener('input', on)
      el?.addEventListener('submit', submit)
      return () => {
        clearTimeout(timer)
        el?.removeEventListener('input', on)
        el?.removeEventListener('submit', submit)
      }
    },
  })
}
