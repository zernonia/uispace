// Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'

export interface FeaturesTabsProps {
  title: string
  subtitle?: string
  items: FeatureTab[]
  interval?: number

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesTabs(props: FeaturesTabsProps) {
  const controller = createFeaturesTabs({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    interval: props.interval,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-tabs', controller: controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-tabs" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-paused={state().paused ? '' : undefined} data-auto={state().auto ? '' : undefined} class={props.class} style={{ '--duration': state().duration }}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="features-tabs-layout">
        <div data-slot="features-tabs-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          <For each={state().items} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <button type="button" role="tab" data-slot="features-tabs-tab" data-id={t$().id} aria-selected={t$().active ? 'true' : 'false'} tabindex={t$().active ? 0 : -1} onClick={() => controller.select(t$().id)}>
                <span data-slot="features-tabs-icon" aria-hidden="true">{t$().icon}</span>
                <span data-slot="features-tabs-copy"><strong>{t$().title}</strong><span>{t$().text}</span></span>
                <i data-slot="features-tabs-progress" aria-hidden="true"></i>
              </button>
            )}
          </For>
        </div>
        <div data-slot="features-tabs-stage">
          <For each={state().items} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <div role="tabpanel" data-slot="features-tabs-panel" tabindex="0" data-active={t$().active ? '' : undefined} aria-label={t$().title}>
                <Show when={t$().image} fallback={<div data-slot="features-tabs-art" aria-hidden="true"><span>{t$().icon}</span><i></i><i></i><i></i></div>}>
                  <img data-slot="features-tabs-image" alt="" draggable="false" decoding="async" src={t$().image} />
                </Show>
                <h3>{t$().title}</h3>
                <ul>
                  <For each={t$().points} keyed={(p: any) => p.id}>
                    {(p$: () => any) => (
                      <li>{p$().text}</li>
                    )}
                  </For>
                </ul>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
