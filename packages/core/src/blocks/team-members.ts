// The team as cards that flip over to say what each person does and where they are. Cards deal in
// one after another when the section scrolls in.
import { define } from '../define'

export interface Person { id: string; name: string; role: string; bio: string; location?: string; hue?: number; /** A portrait. */ avatar?: string }
type Options = { heading: string; subheading?: string; people: Person[] }

export function createTeamMembers(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'people'],
    defaults: { subheading: '' },
    local: { flipped: [] as string[] },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      people: (p.people ?? []).map((x, i) => ({ ...x, i, location: x.location ?? '', hue: x.hue ?? (i * 53 + 20) % 360, flipped: l.flipped.includes(x.id),
        initials: x.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2), label: `${l.flipped.includes(x.id) ? 'Hide' : 'Show'} more about ${x.name}` })),
    }),
    actions: (ctx) => ({
      flip(id: string) {
        const f = ctx.local().flipped
        ctx.update({ flipped: f.includes(id) ? f.filter((x) => x !== id) : [...f, id] })
      },
    }),
  })
}
