// Masked input: text that takes its shape as you type (cards, dates, licence keys) and money with
// its separators, without the caret jumping. In a mask, # takes a digit, A a letter, * either;
// everything else is written for you.
import { store } from '../store'

export type MaskPreset = 'card' | 'expiry' | 'date' | 'time' | 'money'
type Options = {
  value?: string
  mask?: string
  preset?: MaskPreset
  currency?: string
  locale?: string
  placeholder?: string
  label?: string
  onValueChange?: (e: { value: string; raw: string; complete: boolean }) => void
}

const PRESETS: Record<Exclude<MaskPreset, 'money'>, { mask: string; hint: string }> = {
  card: { mask: '#### #### #### ####', hint: '0000 0000 0000 0000' },
  expiry: { mask: '## / ##', hint: 'MM / YY' },
  date: { mask: '##/##/####', hint: 'DD/MM/YYYY' },
  time: { mask: '##:##', hint: 'HH:MM' },
}
const takes = (slot: string, ch: string) => (slot === '#' ? /\d/.test(ch) : slot === 'A' ? /\p{L}/u.test(ch) : slot === '*' ? /[\p{L}\d]/u.test(ch) : false)
const isSlot = (ch: string) => ch === '#' || ch === 'A' || ch === '*'

/** Text shaped by a mask, and the characters that were typed into it. */
export function applyMask(text: string, mask: string): { value: string; raw: string; complete: boolean } {
  const chars = [...text]
  let value = ''
  let raw = ''
  let lead = ''
  let i = 0
  for (const m of mask) {
    if (!isSlot(m)) {
      lead += m
      if (chars[i] === m) i++
      continue
    }
    while (i < chars.length && !takes(m, chars[i])) i++
    if (i >= chars.length) return { value, raw, complete: false }
    const ch = m === 'A' || m === '*' ? chars[i].toUpperCase() : chars[i]
    value += lead + ch
    raw += ch
    lead = ''
    i++
  }
  return { value: value + lead, raw, complete: true }
}

function money(text: string, locale: string | undefined, currency: string) {
  const parts = new Intl.NumberFormat(locale, { style: 'currency', currency }).formatToParts(1234.5)
  const point = parts.find((p) => p.type === 'decimal')?.value ?? ''
  const digits = parts.find((p) => p.type === 'fraction')?.value.length ?? 0
  const symbol = parts.find((p) => p.type === 'currency')?.value ?? currency
  const first = parts.findIndex((p) => p.type === 'currency') < parts.findIndex((p) => p.type === 'integer')
  const clean = [...text].filter((c) => /\d/.test(c) || (point && c === point)).join('')
  const cut = point ? clean.indexOf(point) : -1
  const whole = (cut < 0 ? clean : clean.slice(0, cut)).replace(/^0+(?=\d)/, '').slice(0, 15)
  const part = cut < 0 ? null : clean.slice(cut + 1).replace(/\D/g, '').slice(0, digits)
  if (!whole && part === null) return { value: '', raw: '', complete: false, symbol, first }
  const value = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Number(whole || 0)) + (part === null ? '' : point + part)
  return { value, raw: `${whole || 0}${part ? `.${part}` : ''}`, complete: true, symbol, first }
}

export function createMaskedInput(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let last = ''
  const shape = (text: string) => (opts.preset === 'money' ? money(text, opts.locale, opts.currency ?? 'USD') : applyMask(text, opts.mask ?? PRESETS[(opts.preset ?? 'card') as 'card']?.mask ?? ''))
  const view = (text: string) => {
    const r = shape(text)
    const m = opts.preset === 'money' ? money('1', opts.locale, opts.currency ?? 'USD') : null
    const hint = opts.placeholder ?? (m ? '0' : opts.mask ? opts.mask.replace(/#/g, '0').replace(/\*/g, 'X') : PRESETS[(opts.preset ?? 'card') as 'card'].hint)
    return {
      value: r.value,
      complete: r.complete && !m,
      // The rest of the shape, faint after what is typed.
      rest: r.value ? (m ? '' : hint.slice(r.value.length)) : '',
      hint,
      label: opts.label ?? hint,
      before: m?.first ? m.symbol : '',
      after: m && !m.first ? m.symbol : '',
      mode: (m ? 'decimal' : /[A*]/.test(opts.mask ?? '') ? 'text' : 'numeric') as 'decimal' | 'text' | 'numeric',
      auto: opts.mask || !opts.preset || opts.preset === 'card' ? (opts.mask ? 'off' : 'cc-number') : opts.preset === 'expiry' ? 'cc-exp' : 'off',
    }
  }
  const s = store(view(options.value ?? ''))
  const input = () => root?.querySelector<HTMLInputElement>('[data-slot="masked-input-field"]') ?? null
  const write = (text: string, caret?: number) => {
    const next = view(text)
    last = next.value
    s.set(next)
    const field = input()
    if (!field) return
    if (field.value !== next.value) field.value = next.value
    if (caret !== undefined && document.activeElement === field) field.setSelectionRange(caret, caret)
  }
  // The caret stays after the same typed character, wherever the separators moved it.
  const counted = (text: string) => [...text].filter((c) => (opts.preset === 'money' ? /[\d.,]/.test(c) && !(/[.,]/.test(c) && c !== point()) : /[\p{L}\d]/u.test(c))).length
  const point = () => new Intl.NumberFormat(opts.locale, { minimumFractionDigits: 1 }).formatToParts(1.5).find((p) => p.type === 'decimal')?.value ?? '.'
  const place = (value: string, n: number) => {
    if (n <= 0) return 0
    let seen = 0
    for (let i = 0; i < value.length; i++) {
      if (counted(value[i])) seen++
      if (seen === n) return i + 1
    }
    return value.length
  }
  const onInput = (e: Event) => {
    const field = e.target as HTMLInputElement
    if (field !== input()) return
    e.stopPropagation()
    let text = field.value
    let at = field.selectionStart ?? text.length
    const typed = (e as InputEvent).inputType ?? ''
    // Deleting a separator deletes the character it follows, or nothing would happen.
    if (typed === 'deleteContentBackward' && last.length - text.length === 1 && counted(last) === counted(text) && shape(text).value === last) {
      const cut = text.slice(0, at).replace(/[\p{L}\d]([^\p{L}\d]*)$/u, '$1')
      text = cut + text.slice(at)
      at = cut.length
    }
    const n = counted(text.slice(0, at))
    const r = shape(text)
    // At the end, the caret goes after a separator that was just written.
    write(text, at >= text.length ? r.value.length : place(r.value, n))
    opts.onValueChange?.({ value: r.value, raw: r.raw, complete: r.complete })
  }
  const onBlur = (e: FocusEvent) => {
    // Money settles on its cents when you leave: 1,250.5 becomes 1,250.50.
    if (opts.preset !== 'money' || e.target !== input() || !s.getState().value) return
    const { raw } = shape(s.getState().value)
    const digits = new Intl.NumberFormat(opts.locale, { style: 'currency', currency: opts.currency ?? 'USD' }).resolvedOptions().maximumFractionDigits ?? 2
    if (!raw.includes('.')) return
    write(new Intl.NumberFormat(opts.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Number(raw)))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('input', onInput)
      el?.addEventListener('focusout', onBlur)
      write(opts.value ?? '')
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange }
    },
    setValue(value: string | undefined) {
      opts = { ...opts, value }
      if (value !== undefined && shape(value).value !== s.getState().value) write(value)
    },
    setMask(mask: string | undefined) { opts = { ...opts, mask }; write(s.getState().value || (opts.value ?? '')) },
    setPreset(preset: MaskPreset | undefined) { opts = { ...opts, preset }; write(s.getState().value || (opts.value ?? '')) },
    setCurrency(currency: string | undefined) { opts = { ...opts, currency }; write(s.getState().value || (opts.value ?? '')) },
    setLocale(locale: string | undefined) {
      const { raw } = shape(s.getState().value)
      opts = { ...opts, locale }
      write(opts.preset === 'money' && raw ? raw.replace('.', point()) : s.getState().value || (opts.value ?? ''))
    },
    setPlaceholder(placeholder: string | undefined) { opts = { ...opts, placeholder }; s.set(view(s.getState().value)) },
    setLabel(label: string | undefined) { opts = { ...opts, label }; s.set(view(s.getState().value)) },
    destroy() {
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('focusout', onBlur)
    },
  }
}
