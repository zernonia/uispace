// Hero that books: a full-width photo with the promise on it, and a bar across its foot where you
// pick what and when. The button always says exactly what you are about to book.
import { define } from '../define'

/** What can be booked, e.g. a kind of lesson. */
export interface BookingChoice { id: string; label: string; /** A short line, e.g. "2 hours". */ text?: string; price: number }
/** When, e.g. "Sat 16 Jan". */
export interface BookingDay { id: string; label: string; /** e.g. "0.8 m, clean". */ detail?: string; /** Places left; 0 is full. */ left?: number }
type Options = {
  heading: string; subheading?: string; image: string; alt?: string
  /** The words' colour on the photo: `light` for a dark photo, `dark` for a pale one. */
  ink?: 'light' | 'dark'
  note?: string
  choices: BookingChoice[]; choicesLabel?: string
  days: BookingDay[]; daysLabel?: string
  /** The verb on the button, e.g. "Book". */
  cta?: string; currency?: string
  /** Shown once it is booked; `{what}` and `{when}` are filled in. */
  done?: string
  onBook?: (e: { choice: string; day: string; price: number }) => void
}

export function createHeroBooking(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'image', 'alt', 'ink', 'note', 'choices', 'choicesLabel', 'days', 'daysLabel', 'cta', 'currency', 'done'],
    defaults: { ink: 'light' as const, choicesLabel: 'What', daysLabel: 'When', cta: 'Book', currency: 'USD', done: '{what}, {when}: it’s held for you.' },
    local: { choice: '', day: '', booked: false },
    reveal: 0.15,
    view: (p, l) => {
      const choices = p.choices ?? []
      const days = p.days ?? []
      const money = new Intl.NumberFormat('en', { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 })
      const c = choices.find((x) => x.id === l.choice) ?? choices[0]
      const d = days.find((x) => x.id === l.day && x.left !== 0) ?? days.find((x) => x.left !== 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', image: p.image ?? '', alt: p.alt ?? '', ink: p.ink ?? 'light', note: p.note ?? '',
        choicesLabel: p.choicesLabel ?? '', daysLabel: p.daysLabel ?? '',
        choices: choices.map((x) => ({ id: x.id, label: x.label, text: x.text ?? '' })),
        choice: c?.id ?? '',
        days: days.map((x) => ({ id: x.id, label: x.label, detail: x.detail ?? '', full: x.left === 0, low: x.left !== undefined && x.left > 0 && x.left <= 2, left: x.left === undefined ? '' : x.left === 0 ? 'Full' : x.left === 1 ? '1 place' : `${x.left} places` })),
        day: d?.id ?? '',
        action: d ? `${p.cta} ${d.label}` : 'Fully booked',
        price: c ? money.format(c.price) : '',
        amount: c?.price ?? 0,
        none: !d || !c,
        booked: l.booked,
        thanks: l.booked ? (p.done ?? '').replace('{what}', c?.label ?? '').replace('{when}', d?.label ?? '') : '',
      }
    },
    actions: (ctx) => ({
      choose(id: string) { ctx.update({ choice: id, booked: false }) },
      pick(id: string) { ctx.update({ day: id, booked: false }) },
      book() {
        const p = ctx.props()
        const l = ctx.local()
        const c = p.choices?.find((x) => x.id === l.choice) ?? p.choices?.[0]
        const d = p.days?.find((x) => x.id === l.day && x.left !== 0) ?? p.days?.find((x) => x.left !== 0)
        if (!c || !d) return
        ctx.update({ booked: true })
        ctx.emit('book', { choice: c.id, day: d.id, price: c.price })
      },
    }),
  })
}
