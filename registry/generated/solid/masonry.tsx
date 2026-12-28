// Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
// Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'

export interface MasonryProps {
  items: MasonryItem[]
  columnWidth?: number
  maxColumns?: number
  gap?: number
  pack?: MasonryPack
  label?: string
  onEndReached?: (event: { count: number }) => void
  renderItem?: (item: MasonryItem) => JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Masonry(props: MasonryProps) {
  const controller = createMasonry({
    items: props.items,
    columnWidth: props.columnWidth,
    maxColumns: props.maxColumns,
    gap: props.gap,
    pack: props.pack,
    label: props.label,
    onEndReached: (event) => props.onEndReached?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.columnWidth, (value) => controller.setColumnWidth(value))
  createEffect(() => props.maxColumns, (value) => controller.setMaxColumns(value))
  createEffect(() => props.gap, (value) => controller.setGap(value))
  createEffect(() => props.pack, (value) => controller.setPack(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'masonry', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="masonry" role="list" data-us="" ref={root} aria-label={state().label || undefined} class={props.class} style={{ '--masonry-min': state().min, '--masonry-gap': state().gap }}>
      <For each={state().items} keyed={(x: any) => x.id}>
        {(x$: () => any) => (
          <div data-slot="masonry-item" role="listitem" data-id={x$().id}>
            {props.renderItem ? props.renderItem(x$()) : (
              <article data-slot="masonry-card" data-tinted={x$().color ? '' : undefined} style={{ '--tint': x$().color ?? '' }}>
                <Show when={x$().image}>
                  <img data-slot="masonry-image" draggable="false" decoding="async" src={x$().image ?? ''} alt={x$().alt ?? ''} width={x$().width} height={x$().height} />
                </Show>
                <Show when={x$().title || x$().text || x$().meta}>
                  <div data-slot="masonry-words">
                    <Show when={x$().title}>
                      <b data-slot="masonry-title">{x$().title ?? ''}</b>
                    </Show>
                    <Show when={x$().text}>
                      <p data-slot="masonry-text">{x$().text ?? ''}</p>
                    </Show>
                    <Show when={x$().meta}>
                      <small data-slot="masonry-meta">{x$().meta ?? ''}</small>
                    </Show>
                  </div>
                </Show>
                <Show when={x$().href}>
                  <a data-slot="masonry-link" href={x$().href ?? ''} aria-label={x$().title ?? x$().alt ?? 'Open'}></a>
                </Show>
              </article>
            )}
          </div>
        )}
      </For>
      <span data-slot="masonry-end" aria-hidden="true"></span>
    </div>
  )
}
