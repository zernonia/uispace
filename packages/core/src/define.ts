// A small factory for controllers whose state is a view of their props plus a little local
// state: it keeps the props, gives every prop a `set<Prop>` for the adapters, re-renders the view
// on any change, calls `on<Event>` callbacks, and (for blocks) marks the root `visible` once it
// scrolls in. Behaviour that needs more (gestures, timers, measuring) goes in `mount` or actions.
import { store, type Store } from './store'
import { onVisible } from './blocks/reveal'

type Cap<S extends string> = S extends `${infer F}${infer R}` ? `${Uppercase<F>}${R}` : S
export type Setters<P> = { [K in keyof P & string as `set${Cap<K>}`]-?: (v: P[K]) => void }

export interface Ctx<P, L> {
  /** The current props. */
  props(): P
  /** The local state. */
  local(): L
  /** Change local state and re-render. */
  update(next: Partial<L>): void
  /** Call the `on<Name>` callback, if given. */
  emit(name: string, detail: unknown): void
}

export interface Def<P, L, V, A> {
  /** Every prop the spec syncs, so each gets a setter. */
  props: (keyof P & string)[]
  /** Defaults for optional props. */
  defaults?: Partial<P>
  local?: L
  view(props: P, local: L): V
  actions?: (ctx: Ctx<P, L>) => A
  /** Mark `visible` once the root is this far into view (blocks). */
  reveal?: number
  /** Extra mount work (listeners, timers); returns a cleanup. */
  mount?: (el: HTMLElement | undefined, ctx: Ctx<P, L>, actions: A) => (() => void) | void
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export function define<P extends object, L extends object, V extends object, A extends object>(options: P, def: Def<P, L, V, A>) {
  // An explicit `undefined` (an adapter passing an unset prop) keeps the default.
  const given = Object.fromEntries(Object.entries(options).filter(([, v]) => v !== undefined))
  let props = { ...def.defaults, ...given } as P
  let local = { ...def.local } as L
  const render = () => def.view(props, local)
  const s = store({ ...render(), visible: !def.reveal } as V & { visible: boolean })
  const ctx: Ctx<P, L> = {
    props: () => props,
    local: () => local,
    update(next) {
      local = { ...local, ...next }
      s.set(render())
    },
    emit(name, detail) {
      const fn = (props as Record<string, unknown>)[`on${cap(name)}`]
      if (typeof fn === 'function') fn(detail)
    },
  }
  const setters = {} as Record<string, (v: unknown) => void>
  for (const name of def.props) {
    setters[`set${cap(name)}`] = (v) => {
      props = { ...props, [name]: v === undefined ? (def.defaults as Record<string, unknown> | undefined)?.[name] : v }
      s.set(render())
    }
  }
  const stops: (() => void)[] = []
  const actions = def.actions?.(ctx) ?? ({} as A)
  // An action named like a store or lifecycle method would silently replace it.
  for (const name of ['getState', 'subscribe', 'set', 'mount', 'setOptions', 'destroy']) {
    if (name in actions) throw new Error(`define: an action cannot be called "${name}"`)
  }
  return {
    ...(s as Store<V & { visible: boolean }>),
    ...(setters as Setters<P>),
    ...actions,
    mount(el?: HTMLElement) {
      if (def.reveal) stops.push(onVisible(el, () => s.set({ visible: true } as Partial<V & { visible: boolean }>), def.reveal))
      const stop = def.mount?.(el, ctx, actions)
      if (stop) stops.push(stop)
    },
    setOptions(next: Partial<P>) {
      props = { ...props, ...Object.fromEntries(Object.entries(next).filter(([, v]) => v !== undefined)) }
    },
    destroy() {
      stops.splice(0).forEach((f) => f())
    },
  }
}
