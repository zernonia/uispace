// Phone input: a country picker and a number that takes that country's spacing as you type. Paste
// or type a number with its + code and the country follows. The value is E.164 (+60123456789).
import { store } from '../store'
import { ownEscape } from '../escape'
import { applyMask } from './masked-input'

type Options = { value?: string; country?: string; preferred?: string[]; label?: string; disabled?: boolean; onValueChange?: (e: { value: string; country: string; valid: boolean }) => void }

// iso, name, dial code, spacing of a national number, shortest and longest length. Lengths come
// from each country's numbering plan; a valid length is not proof that a line exists.
const DATA = `AE|United Arab Emirates|971|## ### ####|8|9
AR|Argentina|54|## #### ####|10|11
AT|Austria|43|### #######|7|13
AU|Australia|61|### ### ###|9|9
BD|Bangladesh|880|#### ######|8|10
BE|Belgium|32|### ## ## ##|8|9
BR|Brazil|55|## ##### ####|10|11
CA|Canada|1|(###) ###-####|10|10
CH|Switzerland|41|## ### ## ##|9|9
CL|Chile|56|# #### ####|9|9
CN|China|86|### #### ####|11|11
CO|Colombia|57|### ### ####|10|10
CZ|Czechia|420|### ### ###|9|9
DE|Germany|49|#### #######|7|13
DK|Denmark|45|## ## ## ##|8|8
EG|Egypt|20|### ### ####|9|10
ES|Spain|34|### ### ###|9|9
FI|Finland|358|## ### ####|7|12
FR|France|33|# ## ## ## ##|9|9
GB|United Kingdom|44|#### ######|9|10
GH|Ghana|233|## ### ####|9|9
GR|Greece|30|### ### ####|10|10
HK|Hong Kong|852|#### ####|8|8
HU|Hungary|36|## ### ####|8|9
ID|Indonesia|62|### #### ####|8|12
IE|Ireland|353|## ### ####|7|9
IL|Israel|972|## ### ####|8|9
IN|India|91|##### #####|10|10
IT|Italy|39|### ### ####|6|12
JP|Japan|81|## #### ####|9|10
KE|Kenya|254|### ######|9|9
KR|South Korea|82|## #### ####|8|11
LK|Sri Lanka|94|## ### ####|9|9
MA|Morocco|212|### ######|9|9
MX|Mexico|52|## #### ####|10|10
MY|Malaysia|60|##-### #####|8|10
NG|Nigeria|234|### ### ####|8|10
NL|Netherlands|31|# ########|9|9
NO|Norway|47|### ## ###|8|8
NZ|New Zealand|64|## ### ####|8|10
PE|Peru|51|### ### ###|8|9
PH|Philippines|63|### ### ####|8|10
PK|Pakistan|92|### #######|9|10
PL|Poland|48|### ### ###|9|9
PT|Portugal|351|### ### ###|9|9
RO|Romania|40|### ### ###|9|9
SA|Saudi Arabia|966|## ### ####|8|9
SE|Sweden|46|## ### ## ##|7|10
SG|Singapore|65|#### ####|8|8
TH|Thailand|66|## ### ####|8|9
TR|Türkiye|90|### ### ## ##|10|10
TW|Taiwan|886|### ### ###|8|9
UA|Ukraine|380|## ### ####|9|9
US|United States|1|(###) ###-####|10|10
VN|Vietnam|84|## ### ## ##|9|10
ZA|South Africa|27|## ### ####|9|9`
interface Country { iso: string; name: string; dial: string; mask: string; min: number; max: number; flag: string }
let list: Country[] | undefined
const countries = () => (list ??= DATA.split('\n').map((l) => {
  const [iso, name, dial, mask, min, max] = l.split('|')
  return { iso, name, dial, mask, min: Number(min), max: Number(max), flag: String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0))) }
}))
const find = (iso: string | undefined) => countries().find((c) => c.iso === iso?.toUpperCase())
/** The country a +number belongs to; the current one wins where two share a code (+1). */
const byDial = (digits: string, now: Country) => {
  if (!digits) return undefined
  if (digits.startsWith(now.dial)) return now
  return countries().filter((c) => digits.startsWith(c.dial)).sort((a, b) => b.dial.length - a.dial.length || (a.iso === 'US' ? -1 : 1))[0]
}
/** National digits in the country's spacing; digits past the pattern follow it. */
const space = (digits: string, c: Country) => {
  const slots = c.mask.replace(/[^#]/g, '').length
  const shaped = applyMask(digits.slice(0, slots), c.mask).value.replace(/[^\d)]+$/, '')
  return shaped + digits.slice(slots)
}

export function createPhoneInput(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let country = find(options.country) ?? find('US')!
  let digits = ''
  let open = false
  let q = ''
  let active = 0
  let bound: HTMLElement | null = null
  const read = (value: string | undefined) => {
    const d = (value ?? '').replace(/\D/g, '')
    if (!(value ?? '').trim().startsWith('+')) return void (digits = d.slice(0, country.max))
    const c = byDial(d, country)
    if (c) { country = c; digits = d.slice(c.dial.length).slice(0, c.max) }
  }
  read(options.value)
  const matches = () => {
    const t = q.trim().toLowerCase().replace(/^\+/, '')
    const all = countries()
    if (t) return all.filter((c) => c.name.toLowerCase().includes(t) || c.dial.startsWith(t) || c.iso.toLowerCase() === t).sort((a, b) => Number(!a.name.toLowerCase().startsWith(t)) - Number(!b.name.toLowerCase().startsWith(t)))
    const top = (opts.preferred ?? []).map(find).filter((c): c is Country => !!c)
    return [...top, ...all.filter((c) => !top.includes(c))]
  }
  const view = () => {
    const found = open ? matches() : []
    active = Math.min(active, Math.max(0, found.length - 1))
    const valid = digits.length >= country.min && digits.length <= country.max
    return {
      label: opts.label ?? 'Phone number',
      disabled: !!opts.disabled,
      open,
      iso: country.iso,
      flag: country.flag,
      dial: `+${country.dial}`,
      countryLabel: `Country: ${country.name}, +${country.dial}`,
      number: space(digits, country),
      hint: country.mask.replace(/#/g, '0'),
      valid,
      options: found.map((c, i) => ({ id: c.iso, dom: `phone-country-${c.iso}`, name: c.name, dial: `+${c.dial}`, flag: c.flag, on: c === country, active: i === active })),
      activeId: found[active] ? `phone-country-${found[active].iso}` : undefined,
      none: open && !found.length,
    }
  }
  const s = store(view())
  const field = () => root?.querySelector<HTMLInputElement>('[data-slot="phone-input-field"]') ?? null
  const draw = () => s.set(view())
  const emit = () => opts.onValueChange?.({ value: digits ? `+${country.dial}${digits}` : '', country: country.iso, valid: s.getState().valid })
  const write = (caret?: number) => {
    draw()
    const f = field()
    const text = s.getState().number
    if (f && f.value !== text) f.value = text
    if (f && caret !== undefined && document.activeElement === f) f.setSelectionRange(caret, caret)
  }
  const onInput = (e: Event) => {
    const f = e.target as HTMLInputElement
    if (f !== field()) return
    e.stopPropagation()
    let text = f.value
    let at = f.selectionStart ?? text.length
    const was = s.getState().number
    // Backspace on a space or bracket takes the digit before it.
    if ((e as InputEvent).inputType === 'deleteContentBackward' && text.replace(/\D/g, '') === was.replace(/\D/g, '')) {
      const cut = text.slice(0, at).replace(/\d(\D*)$/, '$1')
      text = cut + text.slice(at)
      at = cut.length
    }
    const n = text.slice(0, at).replace(/\D/g, '').length
    const end = at >= text.length
    // A + waits for the rest of its code before the field takes a country's shape.
    if (text.trim().startsWith('+') && !byDial(text.replace(/\D/g, ''), country)) return
    read(text)
    const shown = space(digits, country)
    let caret = shown.length
    if (!end) {
      caret = 0
      for (let seen = 0; caret < shown.length && seen < n; caret++) if (/\d/.test(shown[caret])) seen++
    }
    write(caret)
    emit()
  }
  const move = (to: number) => {
    active = to
    draw()
    requestAnimationFrame(() => bound?.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' }))
  }
  // The list opens in a popover outside this element, so its field is bound when it appears.
  const onSearch = (e: Event) => { q = (e.target as HTMLInputElement).value; active = 0; draw(); bound?.querySelector('[role="listbox"]')?.scrollTo({ top: 0 }) }
  const onSearchKey = (e: KeyboardEvent) => {
    const n = s.getState().options.length
    if (e.key === 'ArrowDown') move(Math.min(n - 1, active + 1))
    else if (e.key === 'ArrowUp') move(Math.max(0, active - 1))
    else if (e.key === 'Enter') { const o = s.getState().options[active]; if (o) pick(o.id) }
    else return
    e.preventDefault()
  }
  const bind = (tries = 0) => {
    if (!open) return
    const box = [...document.querySelectorAll<HTMLElement>('[data-part="phone-input-picker"]')].find((x) => x.getClientRects().length) ?? null
    const f = box?.querySelector<HTMLInputElement>('input')
    if (!f) return void (tries < 20 && requestAnimationFrame(() => bind(tries + 1)))
    bound = box
    f.addEventListener('input', onSearch)
    f.addEventListener('keydown', onSearchKey)
    f.focus({ preventScroll: true })
    bound?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }
  const setOpen = (next: boolean) => {
    if (next === open || (next && opts.disabled)) return
    open = next
    q = ''
    active = Math.max(0, next ? matches().indexOf(country) : 0)
    draw()
    if (next) requestAnimationFrame(() => bind())
    else bound = null
  }
  const pick = (iso: string) => {
    const c = find(iso)
    if (!c) return
    const changed = c !== country
    country = c
    digits = digits.slice(0, c.max)
    setOpen(false)
    write()
    if (changed) emit()
    // Straight on to the number, after the popover has handed focus back.
    setTimeout(() => { const f = field(); f?.focus(); f?.setSelectionRange(f.value.length, f.value.length) }, 60)
  }
  let offEscape: (() => void) | undefined
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      offEscape?.()
      offEscape = ownEscape()
      el?.addEventListener('input', onInput)
      write()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange } },
    setValue(value: string | undefined) {
      if (value === undefined || value === (digits ? `+${country.dial}${digits}` : '')) return
      read(value)
      write()
    },
    setCountry(iso: string | undefined) {
      const c = find(iso)
      if (!c || iso === opts.country) return
      opts = { ...opts, country: iso }
      if (digits && opts.value?.startsWith('+')) return
      country = c
      write()
    },
    setPreferred(preferred: string[] | undefined) { opts = { ...opts, preferred }; draw() },
    setLabel(label: string | undefined) { opts = { ...opts, label }; draw() },
    setDisabled(disabled: boolean | undefined) { opts = { ...opts, disabled }; draw() },
    /** Open or close the country list. */
    setOpen,
    /** Choose a country by its two-letter code. */
    pick,
    destroy() { offEscape?.(); offEscape = undefined; root?.removeEventListener('input', onInput) },
  }
}
