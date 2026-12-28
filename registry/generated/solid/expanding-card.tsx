// Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
import { createEffect, createSignal, flush, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'

export interface ExpandingCardProps {
  items: ExpandingItem[]
  label?: string
  onOpenChange?: (event: { item: ExpandingItem; open: boolean }) => void
  renderDetail?: (item: ExpandingItem) => JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ExpandingCard(props: ExpandingCardProps) {
  const controller = createExpandingCard({
    items: props.items,
    label: props.label,
    onOpenChange: (event) => props.onOpenChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-card', controller: controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
    controller.mount(root, () => flush())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="expanding-card" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().items} keyed={(x: any) => x.id}>
        {(x$: () => any) => (
          <button type="button" data-slot="expanding-card-tile" aria-haspopup="dialog" data-id={x$().id} onClick={() => controller.open(x$().id)} style={{ '--tint': x$().color ?? '' }}>
            <img alt="" draggable="false" decoding="async" src={x$().image} />
            <span data-slot="expanding-card-words">
              <Show when={x$().eyebrow}>
                <small>{x$().eyebrow ?? ''}</small>
              </Show>
              <b>{x$().title}</b>
              <Show when={x$().text}>
                <span>{x$().text ?? ''}</span>
              </Show>
            </span>
          </button>
        )}
      </For>
      <Show when={state().isOpen && state().current}>
        <div data-slot="expanding-card-overlay" role="dialog" aria-modal="true" aria-label={state().current?.title ?? ''}>
          <div data-slot="expanding-card-backdrop" aria-hidden="true" onClick={() => controller.close()}></div>
          <article data-slot="expanding-card-open">
            <div data-slot="expanding-card-hero" style={{ '--tint': state().current?.color ?? '' }}>
              <img draggable="false" src={state().current?.image ?? ''} alt={state().current?.alt ?? ''} />
              <span data-slot="expanding-card-words">
                <Show when={state().current!.eyebrow}>
                  <small>{state().current!.eyebrow ?? ''}</small>
                </Show>
                <b>{state().current!.title}</b>
                <Show when={state().current!.text}>
                  <span>{state().current!.text ?? ''}</span>
                </Show>
              </span>
            </div>
            <div data-slot="expanding-card-more">
              {props.renderDetail ? props.renderDetail(state().current!) : (
                <>
                  <For each={(state().current?.body ?? [])} keyed={(line: any) => line}>
                    {(line$: () => any) => (
                      <p>{line$()}</p>
                    )}
                  </For>
                </>
              )}
            </div>
            <button type="button" data-slot="expanding-card-close" aria-label="Close" onClick={() => controller.close()}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
            </button>
          </article>
        </div>
      </Show>
    </div>
  )
}
