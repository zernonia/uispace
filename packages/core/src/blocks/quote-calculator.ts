// Quote calculator: every choice moves the price, and a bar shows what it is made of.
import { define } from '../define'
import { clamp } from '../physics'
import { seriesColor } from '../components/chart-kit'

export type QuoteOption = { value: string; label: string; note?: string; price?: number; times?: number }
/** `range` costs `price` for each unit; `choice` has options with a price or a factor (`times`); `extra` is on or off. */
export type QuoteField = { id: string; label: string; /** What the breakdown calls it; the label by default. */ line?: string; kind: 'range' | 'choice' | 'extra'; note?: string; value?: number | string | boolean; min?: number; max?: number; step?: number; unit?: string; price?: number; options?: QuoteOption[]; color?: string }
export type QuoteLine = { id: string; label: string; amount: number }
export type QuoteResult = { total: number; values: Record<string, number | string | boolean>; lines: QuoteLine[] }
type Value = number | string | boolean
type Options = { heading?: string; subheading?: string; fields: QuoteField[]; base?: number; baseLabel?: string; currency?: string; totalLabel?: string; note?: string; cta?: string; onChange?: (e: QuoteResult) => void; onSend?: (e: QuoteResult) => void }

const first = (f: QuoteField): Value => f.value ?? (f.kind === 'range' ? (f.min ?? 0) : f.kind === 'choice' ? (f.options?.[0]?.value ?? '') : false)

/** The sums alone, for your server: never trust a total that came from a browser. */
export function quoteOf(fields: QuoteField[], given: Record<string, Value> = {}, base = 0, baseLabel = 'To start'): QuoteResult {
  const values: Record<string, Value> = {}, lines: QuoteLine[] = base ? [{ id: 'base', label: baseLabel, amount: base }] : []
  const after: { f: QuoteField; o: QuoteOption }[] = []
  for (const f of fields) {
    const v = (values[f.id] = given[f.id] ?? first(f))
    if (f.kind === 'range') lines.push({ id: f.id, label: f.line ?? f.label, amount: clamp(Number(v), f.min ?? 0, f.max ?? 100) * (f.price ?? 0) })
    else if (f.kind === 'extra') { if (v) lines.push({ id: f.id, label: f.line ?? f.label, amount: f.price ?? 0 }) }
    else { const o = f.options?.find((x) => x.value === v); if (o?.times) after.push({ f, o }); else if (o?.price) lines.push({ id: f.id, label: o.label, amount: o.price }) }
  }
  // Factors come last: they are worked out over everything before them.
  let total = lines.reduce((a, l) => a + l.amount, 0)
  for (const { f, o } of after) { const more = total * (o.times! - 1); if (more) lines.push({ id: f.id, label: o.label, amount: more }); total += more }
  return { total: Math.round(total), values, lines: lines.filter((l) => l.amount) }
}

export function createQuoteCalculator(options: Options) {
  let format = { key: '', value: {} as Intl.NumberFormatOptions }
  return define(options, {
    props: ['heading', 'subheading', 'fields', 'base', 'baseLabel', 'currency', 'totalLabel', 'note', 'cta'],
    defaults: { currency: 'USD', totalLabel: 'Your price', cta: 'Send me this quote', baseLabel: 'To start' },
    local: { values: {} as Record<string, Value>, sent: false },
    reveal: 0.15,
    view: (p, l) => {
      const fields = p.fields ?? [], q = quoteOf(fields, l.values, p.base ?? 0, p.baseLabel), cur = p.currency ?? 'USD'
      if (format.key !== cur) format = { key: cur, value: { style: 'currency', currency: cur, maximumFractionDigits: 0 } }
      const money = new Intl.NumberFormat(undefined, format.value), plus = (n?: number) => (n ? `+${money.format(n)}` : 'Included')
      const color = (id: string) => { const i = fields.findIndex((f) => f.id === id); return fields[i]?.color ?? (i < 0 ? 'var(--ui-muted-foreground)' : seriesColor(i)) }
      const up = q.lines.filter((x) => x.amount > 0), sum = up.reduce((a, x) => a + x.amount, 0) || 1
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', totalLabel: p.totalLabel ?? '', note: p.note ?? '', cta: p.cta ?? '', total: q.total, format: format.value,
        fields: fields.map((f) => {
          const v = q.values[f.id], min = f.min ?? 0, max = f.max ?? 100
          return {
            id: f.id, label: f.label, note: f.note ?? '', range: f.kind === 'range', choice: f.kind === 'choice', extra: f.kind === 'extra', color: color(f.id), min, max, step: f.step ?? 1, number: Number(v) || 0, pick: String(v), on: v === true,
            fill: `${((Number(v) - min) / Math.max(1e-9, max - min)) * 100}%`, said: `${v}${f.unit ? ` ${f.unit}` : ''}`, price: plus(f.price),
            options: (f.options ?? []).map((o) => ({ value: o.value, label: o.label, note: o.note ?? '', price: o.times ? (o.times === 1 ? 'Included' : `${o.times > 1 ? '+' : '−'}${Math.round(Math.abs(o.times - 1) * 100)}%`) : plus(o.price) })),
          }
        }),
        lines: q.lines.map((x) => ({ id: x.id, label: x.label, money: money.format(Math.round(x.amount)), color: color(x.id) })),
        parts: up.map((x) => ({ id: x.id, share: `${((x.amount / sum) * 100).toFixed(2)}%`, color: color(x.id) })),
      }
    },
    actions: (ctx) => {
      const now = () => { const p = ctx.props(); return quoteOf(p.fields ?? [], ctx.local().values, p.base ?? 0, p.baseLabel) }
      return {
        /** Set one answer: a number, an option’s value, or true and false for an extra. */
        answer(id: string, value: Value) {
          const f = ctx.props().fields?.find((x) => x.id === id)
          if (!f || now().values[id] === value) return
          const next = f.kind === 'range' ? clamp(Number(value) || 0, f.min ?? 0, f.max ?? 100) : value
          ctx.update({ values: { ...ctx.local().values, [id]: next } })
          ctx.emit('change', now())
        },
        flip(id: string) { this.answer(id, !now().values[id]) },
        send() { ctx.emit('send', now()) },
      }
    },
    mount: (el, _ctx, actions) => {
      const onInput = (e: Event) => { const t = e.target as HTMLInputElement; if (t.dataset.slot === 'quote-calculator-range') actions.answer(t.dataset.id!, Number(t.value)) }
      el?.addEventListener('input', onInput)
      return () => el?.removeEventListener('input', onInput)
    },
  })
}
