// Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroProduct, type HeroAction, type AppScreen } from '@uispace/core/blocks/hero-product'

export interface HeroProductProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  primary?: string
  secondary?: string
  note?: string
  app: AppScreen
  onAction?: (event: HeroAction) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroProduct(props: HeroProductProps) {
  const controller = createHeroProduct({
    badge: props.badge,
    title: props.title,
    highlight: props.highlight,
    subtitle: props.subtitle,
    primary: props.primary,
    secondary: props.secondary,
    note: props.note,
    app: props.app,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.highlight, (value) => controller.setHighlight(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.app, (value) => controller.setApp(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-product', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-product" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-product-copy">
        <Show when={state().badge}>
          <span data-slot="hero-product-badge">{state().badge}</span>
        </Show>
        <h1 data-slot="hero-product-title">
          {state().before}
          <Show when={state().mark}>
            <mark data-slot="hero-product-mark">
              {state().mark}
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
              </svg>
            </mark>
          </Show>
          {state().after}
        </h1>
        <Show when={state().subtitle}>
          <p data-slot="hero-product-subtitle">{state().subtitle}</p>
        </Show>
        <div data-slot="hero-product-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
          <Show when={state().secondary}>
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
          </Show>
        </div>
        <Show when={state().note}>
          <p data-slot="hero-product-note">{state().note}</p>
        </Show>
      </div>
      <div data-slot="hero-product-stage">
        <div data-slot="app-window" aria-hidden="true">
          <div data-slot="app-chrome">
            <i></i>
            <i></i>
            <i></i>
            <Show when={state().app.url}>
              <span data-slot="app-url">{state().app.url}</span>
            </Show>
          </div>
          <div data-slot="app-body">
            <div data-slot="app-side">
              <div data-slot="app-brand"><b>{state().app.mark}</b><span>{state().app.name}</span></div>
              <For each={state().app.nav} keyed={(nv: any) => nv.id}>
                {(nv$: () => any) => (
                  <span data-slot="app-nav" data-active={nv$().active ? '' : undefined}>{nv$().label}</span>
                )}
              </For>
            </div>
            <div data-slot="app-main">
              <div data-slot="app-head">
                <strong>{state().app.heading}</strong>
                <Show when={state().app.action}>
                  <span data-slot="app-action">{state().app.action}</span>
                </Show>
              </div>
              <Show when={state().app.hasStats}>
                <div data-slot="app-stats">
                  <For each={state().app.stats} keyed={(st: any) => st.id}>
                    {(st$: () => any) => (
                      <div data-slot="app-stat" style={{ '--i': st$().index }}>
                        <small>{st$().label}</small>
                        <b>{st$().value}</b>
                        <Show when={st$().delta}>
                          <em>{st$().delta}</em>
                        </Show>
                      </div>
                    )}
                  </For>
                </div>
              </Show>
              <div data-slot="app-table">
                <div data-slot="app-row" data-head="">
                  <For each={state().app.columns} keyed={(co: any) => co.id}>
                    {(co$: () => any) => (
                      <span>{co$().label}</span>
                    )}
                  </For>
                </div>
                <For each={state().app.rows} keyed={(rw: any) => rw.id}>
                  {(rw$: () => any) => (
                    <div data-slot="app-row" style={{ '--i': rw$().index }}>
                      <span data-slot="app-lead"><i>{rw$().avatar}</i>{rw$().lead}</span>
                      <For each={rw$().cells} keyed={(ce: any) => ce.id}>
                        {(ce$: () => any) => (
                          <span>{ce$().text}</span>
                        )}
                      </For>
                      <Show when={rw$().status}>
                        <span>
                          <em data-slot="app-status" data-tone={rw$().tone}>{rw$().status}</em>
                        </span>
                      </Show>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
