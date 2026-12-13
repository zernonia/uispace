// Live mounts for the Customize panel: the component itself (not its demo), rendered with
// props that change in place as the panel's controls move. One small adapter per framework.
import type { Framework } from '../../playground/src/components/mount'

export interface Live {
  update(props: Record<string, unknown>): void
  destroy(): void
}

const components: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob('../../../registry/generated/react/*.tsx'),
  vue: import.meta.glob('../../../registry/generated/vue/*.vue'),
  svelte: import.meta.glob('../../../registry/generated/svelte/*.svelte'),
  solid: import.meta.glob('../../../registry/generated/solid/*.tsx'),
  angular: import.meta.glob('../../../registry/generated/angular/*.ts'),
  web: import.meta.glob('../../../registry/generated/web/*.ts'),
}
const EXT: Record<Framework, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

export const canLive = (fw: Framework, slug: string) => !!components[fw][`../../../registry/generated/${fw}/${slug}.${EXT[fw]}`]

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Mounts `slug` into `el` with `props`; `on(event, detail)` hears every event it fires. */
export async function mountLive(fw: Framework, el: HTMLElement, slug: string, name: string, props: Record<string, unknown>, events: string[], on: (event: string, detail: unknown) => void): Promise<Live> {
  const mod = await components[fw][`../../../registry/generated/${fw}/${slug}.${EXT[fw]}`]()
  switch (fw) {
    case 'react': {
      const [{ createElement }, { flushSync }, { createRoot }] = await Promise.all([import('react'), import('react-dom'), import('react-dom/client')])
      const handlers = Object.fromEntries(events.map((e) => [`on${cap(e)}`, (d: unknown) => on(e, d)]))
      const root = createRoot(el)
      const render = (p: Record<string, unknown>) => flushSync(() => root.render(createElement(mod[name], { ...p, ...handlers })))
      render(props)
      return { update: render, destroy: () => root.unmount() }
    }
    case 'vue': {
      const { createApp, h, shallowReactive } = await import('vue')
      const state = shallowReactive({ ...props })
      const handlers = Object.fromEntries(events.map((e) => [`on${cap(e)}`, (d: unknown) => on(e, d)]))
      const app = createApp({ render: () => h(mod.default, { ...state, ...handlers }) })
      app.mount(el)
      return {
        update: (p) => {
          for (const k of Object.keys(state)) if (!(k in p)) delete (state as any)[k]
          Object.assign(state, p)
        },
        destroy: () => app.unmount(),
      }
    }
    case 'svelte': {
      const [{ mount, unmount }, { reactiveProps }] = await Promise.all([import('svelte'), import('./live-state.svelte')])
      const state = reactiveProps<Record<string, unknown>>({ ...props, ...Object.fromEntries(events.map((e) => [`on${e.toLowerCase()}`, (d: unknown) => on(e, d)])) })
      const app = mount(mod.default, { target: el, props: state })
      return {
        update: (p) => {
          for (const k of Object.keys(props)) if (!(k in p)) state[k] = undefined
          Object.assign(state, p)
        },
        destroy: () => void unmount(app),
      }
    }
    case 'solid': {
      const [{ render, createComponent }, { createSignal }] = await Promise.all([import('@solidjs/web'), import('solid-js')])
      const [get, set] = createSignal<Record<string, unknown>>({ ...props })
      const keys = new Set(Object.keys(props))
      const live: Record<string, unknown> = Object.fromEntries(events.map((e) => [`on${cap(e)}`, (d: unknown) => on(e, d)]))
      const getters = () => {
        for (const k of keys) if (!Object.getOwnPropertyDescriptor(live, k)) Object.defineProperty(live, k, { enumerable: true, get: () => get()[k] })
      }
      getters()
      const stop = render(() => createComponent(mod[name], live as never), el)
      return {
        update: (p) => {
          for (const k of Object.keys(p)) keys.add(k)
          getters()
          set({ ...p })
        },
        destroy: stop,
      }
    }
    case 'angular': {
      await import('@angular/compiler')
      const [{ createComponent }, { createApplication }] = await Promise.all([import('@angular/core'), import('@angular/platform-browser')])
      const app = await createApplication()
      const ref = createComponent(mod[name], { environmentInjector: app.injector, hostElement: el })
      const apply = (p: Record<string, unknown>) => {
        for (const [k, v] of Object.entries(p)) ref.setInput(k, v)
        ref.changeDetectorRef.detectChanges()
      }
      for (const e of events) (ref.instance as any)[e]?.subscribe?.((d: unknown) => on(e, d))
      app.attachView(ref.hostView)
      apply(props)
      return {
        update: (p) => {
          for (const k of Object.keys(props)) if (!(k in p)) p = { ...p, [k]: undefined }
          apply(p)
        },
        destroy: () => {
          ref.destroy()
          app.destroy()
        },
      }
    }
    case 'web': {
      mod[`define${name}`]()
      const node = document.createElement(`us-${slug}`) as HTMLElement & Record<string, unknown>
      for (const e of events) node.addEventListener(e.toLowerCase(), (ev) => on(e, (ev as CustomEvent).detail))
      const apply = (p: Record<string, unknown>) => {
        for (const [k, v] of Object.entries(p)) node[k] = v
      }
      apply(props)
      el.append(node)
      return {
        update: (p) => {
          for (const k of Object.keys(props)) if (!(k in p)) p = { ...p, [k]: undefined }
          apply(p)
        },
        destroy: () => node.remove(),
      }
    }
  }
}
