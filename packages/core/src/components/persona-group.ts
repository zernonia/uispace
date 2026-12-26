// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you
// point at or reach with the keyboard.
import { store } from '../store'
import { livePersona, personaSvg, personaUri, type LivePersona, type PersonaFrame, type PersonaLook } from '../persona/engine'
import type { PersonaStatus, PersonaStyle, Traits } from '../persona/kit'
import { PERSONA_WORDS } from './persona'

export type PersonaPerson = { id: string; name: string; label?: string; status?: PersonaStatus; level?: number; variant?: string | PersonaStyle; traits?: Traits; brand?: string }
type Options = { people: PersonaPerson[]; speaking?: string | null; variant?: string | PersonaStyle; frame?: PersonaFrame; label?: string; onSelect?: (e: { person: PersonaPerson }) => void }

export function createPersonaGroup(options: Options) {
  // Angular and custom elements hand their props over after this runs.
  let opts = { ...options, people: options.people ?? [] }
  let root: HTMLElement | undefined
  let hot: string | null = null
  const live = new Map<string, LivePersona>()
  const srcs = new Map<string, string>()
  const looks = new Map<string, string>()
  const statusOf = (p: PersonaPerson): PersonaStatus => (p.id === opts.speaking ? 'talking' : (p.status ?? 'idle'))
  const lookOf = (p: PersonaPerson): PersonaLook => ({ name: p.name, variant: p.variant ?? opts.variant, status: statusOf(p), level: p.level, traits: p.traits, brand: p.brand, frame: opts.frame })
  const view = () => ({
    label: opts.label ?? 'In the room',
    items: opts.people.map((p) => {
      const look = lookOf(p)
      const key = JSON.stringify(look)
      if (!srcs.has(p.id) || (!live.has(p.id) && looks.get(p.id) !== key)) { looks.set(p.id, key); srcs.set(p.id, personaUri(personaSvg(look))) }
      const words = PERSONA_WORDS[look.status!]
      return { id: p.id, src: srcs.get(p.id)!, text: p.label ?? p.name, says: words ? `${p.label ?? p.name}, ${words}` : (p.label ?? p.name), speaking: p.id === opts.speaking }
    }),
  })
  const s = store(view())
  const face = (id: string) => root?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"] [data-slot="persona-group-face"]`) ?? null
  // Straight ahead for the one being looked at, the pointer when nobody is.
  const lookAt = (id: string) => () => {
    const who = hot ?? opts.speaking
    if (!who) return undefined
    if (who === id) return hot ? undefined : null
    const r = face(who)?.getBoundingClientRect()
    return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : undefined
  }
  const sync = () => {
    if (!root) return
    for (const [id, l] of live) if (!opts.people.some((p) => p.id === id)) { l.stop(); live.delete(id) }
    for (const p of opts.people) {
      const el = face(p.id)
      if (live.has(p.id)) live.get(p.id)!.set(lookOf(p))
      else if (el) live.set(p.id, livePersona(el, lookOf(p), { lookAt: lookAt(p.id), onStill: (src) => { srcs.set(p.id, src); s.set(view()) } }))
    }
  }
  const put = (next: Partial<Options>) => {
    opts = { ...opts, ...next }
    s.set(view())
    // Someone new has no element until the framework has drawn them.
    if (root) requestAnimationFrame(sync)
  }
  const attend = (id: string | null) => { if (id !== hot) { hot = id; for (const l of live.values()) l.nudge() } }
  const idOf = (e: Event) => (e.target as Element).closest<HTMLElement>('[data-slot="persona-group-item"]')?.dataset.id ?? null
  const onOver = (e: PointerEvent) => attend(idOf(e))
  const onOut = () => attend(null)
  const onFocus = (e: FocusEvent) => { if ((e.target as Element).matches(':focus-visible')) attend(idOf(e)) }
  const onClick = (e: MouseEvent) => {
    const person = opts.people.find((p) => p.id === idOf(e))
    if (!person) return
    live.get(person.id)?.play('hop')
    opts.onSelect?.({ person })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      el.addEventListener('pointerover', onOver)
      el.addEventListener('pointerleave', onOut)
      el.addEventListener('focusin', onFocus)
      el.addEventListener('focusout', onOut)
      el.addEventListener('click', onClick)
      sync()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSelect: next.onSelect ?? opts.onSelect } },
    setPeople(people: PersonaPerson[]) { put({ people: people ?? [] }) },
    setSpeaking(speaking?: string | null) { put({ speaking }) },
    setVariant(variant?: string | PersonaStyle) { put({ variant }) },
    setFrame(frame?: PersonaFrame) { put({ frame }) },
    setLabel(label?: string) { put({ label }) },
    destroy() {
      for (const l of live.values()) l.stop()
      live.clear()
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerleave', onOut)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onOut)
      root?.removeEventListener('click', onClick)
      root = undefined
    },
  }
}
