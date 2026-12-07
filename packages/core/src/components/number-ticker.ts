// Number ticker state, shared by every framework's NumberTicker.
// The formatted number is split into characters. Digits are keyed by their place from the
// right, so when the value changes each place keeps its element and its reel of 0–9 rolls
// (CSS transitions translate by --digit); places that appear or vanish enter and leave.

export interface NumberTickerChar {
  key: string
  char: string
  /** 0–9 for a digit, null for anything else (separators, signs, units). */
  digit: number | null
}

export interface NumberTickerState {
  chars: NumberTickerChar[]
  label: string
  /** The reel shown inside every digit place. */
  reel: number[]
}

export interface NumberTickerOptions {
  value: number
  locale?: string
  format?: Intl.NumberFormatOptions
}

export interface NumberTicker {
  getState(): NumberTickerState
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setValue(value: number): void
  setFormat(format: Intl.NumberFormatOptions | undefined): void
  destroy(): void
}

const REEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function split(label: string): NumberTickerChar[] {
  const chars = [...label]
  let place = 0
  let other = 0
  // Walk from the right so a digit's key is its place value (ones, tens, …).
  const out = chars.reverse().map((char) => {
    const digit = /\d/.test(char) ? Number(char) : null
    return digit === null ? { key: `s${other++}${char}`, char, digit } : { key: `d${place++}`, char, digit }
  })
  return out.reverse()
}

export function createNumberTicker(options: NumberTickerOptions): NumberTicker {
  let value = options.value
  let format = options.format
  const listeners = new Set<() => void>()
  const make = (): NumberTickerState => {
    const label = new Intl.NumberFormat(options.locale, format).format(value ?? 0)
    return { chars: split(label), label, reel: REEL }
  }
  let state = make()
  const commit = () => {
    state = make()
    listeners.forEach((l) => l())
  }
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(_root?: HTMLElement) {},
    setValue(next) {
      if (next === value) return
      value = next
      commit()
    },
    setFormat(next) {
      if (JSON.stringify(next) === JSON.stringify(format)) return
      format = next
      commit()
    },
    destroy() {},
  }
}
