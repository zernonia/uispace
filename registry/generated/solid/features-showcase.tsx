// Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
// Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'

export interface FeaturesShowcaseProps {
  eyebrow?: string
  title: string
  subtitle?: string
  items: ShowcaseItem[]
  interval?: number

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesShowcase(props: FeaturesShowcaseProps) {
  const controller = createFeaturesShowcase({
    eyebrow: props.eyebrow,
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    interval: props.interval,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.eyebrow, (value) => controller.setEyebrow(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-showcase', controller: controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-showcase" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-paused={state().paused ? '' : undefined} data-auto={state().auto ? '' : undefined} class={props.class} style={{ '--duration': state().duration }}>
      <header data-slot="features-showcase-head">
        <Show when={state().eyebrow}>
          <p data-slot="block-eyebrow">{state().eyebrow}</p>
        </Show>
        <h2>{state().title}</h2>
        <Show when={state().subtitle}>
          <p>{state().subtitle}</p>
        </Show>
      </header>
      <div data-slot="features-showcase-layout">
        <div data-slot="features-showcase-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          <For each={state().tabs} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <button type="button" role="tab" data-slot="features-showcase-tab" data-id={t$().id} aria-selected={t$().active ? 'true' : 'false'} tabindex={t$().active ? 0 : -1} onClick={() => controller.select(t$().id)}>
                <strong>{t$().title}</strong>
                <span>{t$().text}</span>
                <i data-slot="features-showcase-progress" aria-hidden="true"></i>
              </button>
            )}
          </For>
        </div>
        <div data-slot="features-showcase-stage" role="tabpanel" aria-label="Preview">
          <For each={state().screens} keyed={(sc: any) => sc.id}>
            {(sc$: () => any) => (
              <div data-slot="features-showcase-screen" data-side={sc$().side}>
                <div data-slot="app-window" aria-hidden="true">
                  <div data-slot="app-chrome">
                    <i></i>
                    <i></i>
                    <i></i>
                    <Show when={sc$().app.url}>
                      <span data-slot="app-url">{sc$().app.url}</span>
                    </Show>
                  </div>
                  <div data-slot="app-body">
                    <div data-slot="app-side">
                      <div data-slot="app-brand"><b>{sc$().app.mark}</b><span>{sc$().app.name}</span></div>
                      <For each={sc$().app.nav} keyed={(nv: any) => nv.id}>
                        {(nv$: () => any) => (
                          <span data-slot="app-nav" data-active={nv$().active ? '' : undefined}>{nv$().label}</span>
                        )}
                      </For>
                    </div>
                    <div data-slot="app-main">
                      <div data-slot="app-head">
                        <strong>{sc$().app.heading}</strong>
                        <Show when={sc$().app.action}>
                          <span data-slot="app-action">{sc$().app.action}</span>
                        </Show>
                      </div>
                      <Show when={sc$().app.hasStats}>
                        <div data-slot="app-stats">
                          <For each={sc$().app.stats} keyed={(st: any) => st.id}>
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
                          <For each={sc$().app.columns} keyed={(co: any) => co.id}>
                            {(co$: () => any) => (
                              <span>{co$().label}</span>
                            )}
                          </For>
                        </div>
                        <For each={sc$().app.rows} keyed={(rw: any) => rw.id}>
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
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
