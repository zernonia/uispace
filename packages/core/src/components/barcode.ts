// Barcode: Code 128 (any text), EAN-13, UPC-A and Code 39 as crisp bars in the theme's ink. The
// bars grow in from the middle, and again when the value changes.
import { store } from '../store'

export type BarcodeFormat = 'code128' | 'ean13' | 'upca' | 'code39'
type Options = { value: string; format?: BarcodeFormat; showText?: boolean; label?: string }

// Code 128: widths of bar, space, bar… for each symbol value; the last is the stop.
const C128 = '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ')
const C39 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*'
const C39P = '000110100 100100001 001100001 101100000 000110001 100110000 001110000 000100101 100100100 001100100 100001001 001001001 101001000 000011001 100011000 001011000 000001101 100001100 001001100 000011100 100000011 001000011 101000010 000010011 100010010 001010010 000000111 100000110 001000110 000010110 110000001 011000001 111000000 010010001 110010000 011010000 010000101 110000100 011000100 010101000 010100010 010001010 000101010 010010100'.split(' ')
const L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' ')
const PARITY = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ')
const flip = (b: string) => b.replace(/[01]/g, (x) => (x === '1' ? '0' : '1'))

const widths = (w: string) => [...w].map((n, i) => (i % 2 ? '0' : '1').repeat(Number(n))).join('')

function code128(text: string) {
  const out: number[] = []
  let set = ''
  let i = 0
  const digits = (at: number) => /^\d*/.exec(text.slice(at))![0].length
  while (i < text.length) {
    const d = digits(i)
    // Pairs of digits take half the room in set C.
    if ((set === 'C' ? d >= 2 : d >= 4 || (d === text.length && d >= 2 && d % 2 === 0)) ) {
      if (set !== 'C') out.push(out.length ? 99 : 105)
      set = 'C'
      out.push(Number(text.slice(i, i + 2)))
      i += 2
      continue
    }
    if (set !== 'B') out.push(out.length ? 100 : 104)
    set = 'B'
    const c = text.charCodeAt(i++)
    if (c < 32 || c > 126) return null
    out.push(c - 32)
  }
  const check = out.reduce((n, v, k) => n + v * (k || 1), 0) % 103
  return [...out, check, 106].map((v) => widths(C128[v])).join('')
}
const checkDigit = (d: string) => (10 - ([...d].reverse().reduce((n, c, i) => n + Number(c) * (i % 2 ? 1 : 3), 0) % 10)) % 10

/** The bars of a value: a string of 1 (bar) and 0 (space), and the text under it. Null when the value doesn't fit the format. */
export function encodeBarcode(value: string, format: BarcodeFormat = 'code128'): { bits: string; text: string } | null {
  if (format === 'code39') {
    const v = value.toUpperCase()
    if (!v || [...v].some((c) => !C39.includes(c) || c === '*')) return null
    const bits = [...`*${v}*`].map((c) => [...C39P[C39.indexOf(c)]].map((w, i) => (i % 2 ? '0' : '1').repeat(w === '1' ? 3 : 1)).join('')).join('0')
    return { bits, text: v }
  }
  if (format === 'ean13' || format === 'upca') {
    const want = format === 'ean13' ? 13 : 12
    let d = value.replace(/[\s-]/g, '')
    if (!/^\d+$/.test(d)) return null
    if (d.length === want - 1) d += checkDigit(d)
    if (d.length !== want || checkDigit(d.slice(0, -1)) !== Number(d.at(-1))) return null
    const e = format === 'upca' ? `0${d}` : d
    const left = [...e.slice(1, 7)].map((c, i) => (PARITY[Number(e[0])][i] === 'L' ? L[Number(c)] : [...flip(L[Number(c)])].reverse().join(''))).join('')
    const right = [...e.slice(7)].map((c) => flip(L[Number(c)])).join('')
    return { bits: `101${left}01010${right}101`, text: format === 'ean13' ? `${d[0]} ${d.slice(1, 7)} ${d.slice(7)}` : `${d[0]} ${d.slice(1, 6)} ${d.slice(6, 11)} ${d[11]}` }
  }
  const bits = value ? code128(value) : null
  return bits ? { bits, text: value } : null
}

export function createBarcode(options: Options) {
  let opts = options
  let turn = 0
  const view = () => {
    const r = encodeBarcode(opts.value ?? '', opts.format)
    const bars: { id: string; x: number; w: number; d: number }[] = []
    const quiet = 10
    if (r) for (const m of r.bits.matchAll(/1+/g)) bars.push({ id: `${turn}-${m.index}`, x: quiet + m.index, w: m[0].length, d: Math.abs(m.index / r.bits.length - 0.5) })
    const width = (r?.bits.length ?? 0) + quiet * 2
    return {
      bars,
      box: `0 0 ${width} 60`,
      width,
      ok: !!r,
      text: r && opts.showText !== false ? r.text : '',
      label: r ? (opts.label ?? `Barcode: ${r.text}`) : `“${opts.value ?? ''}” can’t be a ${{ code128: 'Code 128', ean13: 'EAN-13', upca: 'UPC-A', code39: 'Code 39' }[opts.format ?? 'code128']} barcode`,
    }
  }
  const s = store(view())
  const change = (next: Partial<Options>, redraw = true) => {
    opts = { ...opts, ...next }
    if (redraw) turn++
    s.set(view())
  }
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setValue: (value: string) => { if (value !== opts.value) change({ value }) },
    setFormat: (format: BarcodeFormat | undefined) => { if (format !== opts.format) change({ format }) },
    setShowText: (showText: boolean | undefined) => change({ showText }, false),
    setLabel: (label: string | undefined) => change({ label }, false),
    destroy() {},
  }
}
