// Persona: a picture of its own for any name. It looks at your pointer, reacts to hover and press,
// and shows what a person or an agent is doing.
import { store } from '../store'
import { livePersona, personaSvg, personaUri, type LivePersona, type PersonaFrame, type PersonaLook } from '../persona/engine'
import type { PersonaStatus, PersonaStyle } from '../persona/kit'

export { addPersonaStyles, buildPersona, personaSvg, personaUri, PERSONA_FRAMES, PERSONA_PALETTES } from '../persona/engine'
export type { PersonaFrame, PersonaLook } from '../persona/engine'
export type { PersonaStatus, PersonaStyle } from '../persona/kit'
export type PersonaTraits = Record<string, string | number | undefined>
export type PersonaMotion = 'hover' | 'always'
export type PersonaFinish = 'flat' | 'soft' | 'glossy'

export const PERSONA_WORDS: Record<PersonaStatus, string> = { idle: '', thinking: 'thinking', talking: 'talking', happy: 'done', asleep: 'away', oops: 'has a problem' }

type Options = PersonaLook & { size?: number; move?: string; decorative?: boolean; onMoveEnd?: (e: { move: string }) => void }

export function createPersona(options: Options) {
  let opts = options
  let live: LivePersona | undefined
  const look = ({ size, move, decorative, onMoveEnd, ...rest }: Options): PersonaLook => ({ ...rest, name: rest.name ?? '' })
  const alt = () => (opts.decorative ? '' : [opts.name, PERSONA_WORDS[opts.status ?? 'idle']].filter(Boolean).join(', '))
  const size = () => (opts.size ? `${opts.size}px` : undefined)
  const s = store({ src: personaUri(personaSvg(look(options))), alt: alt(), size: size(), status: options.status ?? 'idle' })
  const put = (next: Partial<Options>) => {
    if ((Object.keys(next) as (keyof Options)[]).every((k) => next[k] === opts[k])) return
    opts = { ...opts, ...next }
    if (live) live.set(look(opts))
    else s.set({ src: personaUri(personaSvg(look(opts))) })
    s.set({ alt: alt(), size: size(), status: opts.status ?? 'idle' })
  }
  const play = (move: string) => live?.play(move) ?? false
  return {
    ...s,
    /** Plays a move once. Only clay has them; true when it started. */
    play,
    mount(el?: HTMLElement) {
      if (!el) return
      live = livePersona(el, look(opts), { onStill: (src) => s.set({ src }), onMoveEnd: (move) => opts.onMoveEnd?.({ move }) })
      if (opts.move) play(opts.move)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onMoveEnd: next.onMoveEnd ?? opts.onMoveEnd } },
    setName(name: string) { put({ name }) },
    setVariant(variant?: string | PersonaStyle) { put({ variant }) },
    setStatus(status?: PersonaStatus) { put({ status }) },
    setLevel(level?: number) { opts = { ...opts, level }; live?.set({ level }) },
    setTraits(traits?: PersonaTraits) { if (JSON.stringify(traits) !== JSON.stringify(opts.traits)) put({ traits: traits && { ...traits } }) },
    setBrand(brand?: string) { put({ brand }) },
    setColors(colors?: string[]) { if (String(colors) !== String(opts.colors)) put({ colors: colors && [...colors] }) },
    setFrame(frame?: PersonaFrame) { put({ frame }) },
    setFinish(finish?: PersonaFinish) { put({ finish }) },
    setRing(ring?: number) { put({ ring }) },
    setPopOut(popOut?: boolean) { put({ popOut }) },
    setTransparent(transparent?: boolean) { put({ transparent }) },
    setMotion(motion?: PersonaMotion) { put({ motion }) },
    setGaze(gaze?: number) { put({ gaze }) },
    setHover(hover?: number) { put({ hover }) },
    setBounce(bounce?: number) { put({ bounce }) },
    setSpeed(speed?: number) { put({ speed }) },
    setSize(size?: number) { put({ size }) },
    setDecorative(decorative?: boolean) { put({ decorative }) },
    setMove(move?: string) { opts = { ...opts, move }; if (move) play(move) },
    destroy() { live?.stop(); live = undefined },
  }
}
