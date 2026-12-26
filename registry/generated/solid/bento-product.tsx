// Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'

export interface BentoProductProps {
  eyebrow?: string
  title: string
  subtitle?: string
  cards: BentoCard[]

  /** Added to the root element's classes. */
  class?: string
}

export function BentoProduct(props: BentoProductProps) {
  const controller = createBentoProduct({
    eyebrow: props.eyebrow,
    title: props.title,
    subtitle: props.subtitle,
    cards: props.cards,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.eyebrow, (value) => controller.setEyebrow(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.cards, (value) => controller.setCards(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bento-product', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="bento-product" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="bento-product-head">
        <Show when={state().eyebrow}>
          <p data-slot="block-eyebrow">{state().eyebrow}</p>
        </Show>
        <h2>{state().title}</h2>
        <Show when={state().subtitle}>
          <p>{state().subtitle}</p>
        </Show>
      </header>
      <ul data-slot="bento-product-grid">
        <For each={state().cards} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <li data-slot="bento-product-card" data-kind={c$().kind} style={{ '--i': c$().index }}>
              <div data-slot="bento-product-ui" aria-hidden="true">
                <Show when={c$().kind === 'metric'}>
                  <div data-slot="bento-product-metric"><b>{c$().figure}</b><small>{c$().caption}</small></div>
                </Show>
                <Show when={c$().kind === 'bars'}>
                  <div data-slot="bento-product-bars">
                    <div>
                      <For each={c$().bars} keyed={(b: any) => b.id}>
                        {(b$: () => any) => (
                          <span data-last={b$().last ? '' : undefined} style={{ '--h': b$().h, '--i': b$().index }}></span>
                        )}
                      </For>
                    </div>
                    <small>{c$().caption}</small>
                  </div>
                </Show>
                <Show when={c$().kind === 'command'}>
                  <div data-slot="bento-product-command">
                    <p data-slot="bento-product-query"><kbd>⌘K</kbd><span>{c$().typed}</span><i></i></p>
                    <ul>
                      <For each={c$().lines} keyed={(l: any) => l.id}>
                        {(l$: () => any) => (
                          <li data-slot="bento-product-line" data-tone={l$().tone} style={{ '--i': l$().index }}>
                            <i aria-hidden="true">{l$().avatar}</i>
                            <span>{l$().label}</span>
                            <Show when={l$().meta}>
                              <small>{l$().meta}</small>
                            </Show>
                            <kbd>↵</kbd>
                          </li>
                        )}
                      </For>
                    </ul>
                  </div>
                </Show>
                <Show when={c$().kind === 'list' || c$().kind === 'activity'}>
                  <ul data-slot="bento-product-list">
                    <For each={c$().lines} keyed={(l: any) => l.id}>
                      {(l$: () => any) => (
                        <li data-slot="bento-product-line" data-tone={l$().tone} style={{ '--i': l$().index }}>
                          <i aria-hidden="true">{l$().avatar}</i>
                          <span>{l$().label}</span>
                          <Show when={l$().meta}>
                            <small>{l$().meta}</small>
                          </Show>
                        </li>
                      )}
                    </For>
                  </ul>
                </Show>
              </div>
              <div data-slot="bento-product-copy">
                <Show when={c$().eyebrow}>
                  <p data-slot="bento-product-eyebrow">{c$().eyebrow}</p>
                </Show>
                <h3>{c$().title}</h3>
                <p>{c$().text}</p>
              </div>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
