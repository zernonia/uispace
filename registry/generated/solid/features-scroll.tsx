// Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
// Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'

export interface FeaturesScrollProps {
  heading: string
  subheading?: string
  items: ScrollFeature[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesScroll(props: FeaturesScrollProps) {
  const controller = createFeaturesScroll({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-scroll', controller: controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-scroll" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <div data-slot="features-scroll-body">
        <ol data-slot="features-scroll-steps">
          <For each={state().items} keyed={(it: any) => it.id}>
            {(it$: () => any) => (
              <li data-slot="features-scroll-step" data-index={it$().i} data-active={it$().on ? '' : undefined}>
                <button type="button" aria-current={it$().on ? 'step' : undefined} onClick={() => controller.show(it$().i)}><span>{it$().n}</span><b>{it$().title}</b></button>
                <p>{it$().text}</p>
              </li>
            )}
          </For>
        </ol>
        <div data-slot="features-scroll-sticky">
          <div data-slot="features-scroll-panel" aria-hidden="true">
            <For each={state().items} keyed={(it: any) => it.id}>
              {(it$: () => any) => (
                <div data-slot="features-scroll-scene" data-active={it$().on ? '' : undefined} style={{ '--hue': it$().hue }}>
                  <Show when={it$().image}>
                    <img alt="" draggable="false" decoding="async" src={it$().image} />
                  </Show>
                  <Show when={it$().plain}>
                    <i></i>
                  </Show>
                  <Show when={it$().plain}>
                    <i></i>
                  </Show>
                  <Show when={it$().plain}>
                    <i></i>
                  </Show>
                  <Show when={it$().stat}>
                    <b>{it$().stat}</b>
                  </Show>
                  <Show when={it$().plain}>
                    <span>{it$().title}</span>
                  </Show>
                  <ul>
                    <For each={it$().lines} keyed={(x: any) => x.id}>
                      {(x$: () => any) => (
                        <li data-tone={x$().tone} style={{ '--j': x$().j }}>
                          <span>{x$().label}</span>
                          <Show when={x$().meta}>
                            <small>{x$().meta}</small>
                          </Show>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
            <span data-slot="features-scroll-progress" style={{ '--p': state().progress }}></span>
          </div>
        </div>
      </div>
    </section>
  )
}
