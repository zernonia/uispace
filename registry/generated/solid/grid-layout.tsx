// Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
// Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'

export interface GridLayoutProps {
  items: GridItem[]
  cols?: number
  rowHeight?: number
  gap?: number
  onLayoutChange?: (event: { items: GridItem[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GridLayout(props: GridLayoutProps) {
  const controller = createGridLayout({
    items: props.items,
    cols: props.cols,
    rowHeight: props.rowHeight,
    gap: props.gap,
    onLayoutChange: (event) => props.onLayoutChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.cols, (value) => controller.setCols(value))
  createEffect(() => props.rowHeight, (value) => controller.setRowHeight(value))
  createEffect(() => props.gap, (value) => controller.setGap(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'grid-layout', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="grid-layout" data-us="" ref={root} data-dragging={state().dragging || undefined} class={props.class}>
      <div data-slot="grid-layout-board" style={{ '--cols': state().cols, '--col': state().col, '--row': state().row, '--gap': state().gap, '--height': state().height }}>
        <Show when={state().placeholder}>
          <div data-slot="grid-layout-placeholder" aria-hidden="true" style={{ '--x': state().placeholder?.x ?? '0', '--y': state().placeholder?.y ?? '0', '--w': state().placeholder?.w ?? '1', '--h': state().placeholder?.h ?? '1' }}></div>
        </Show>
        <For each={state().tiles} keyed={(t: any) => t.id}>
          {(t$: () => any) => (
            <article data-slot="grid-layout-item" tabindex="0" aria-roledescription="movable tile" data-id={t$().id} aria-label={t$().aria} data-moving={t$().moving ? '' : undefined} data-mode={t$().mode || undefined} data-settling={t$().settling ? '' : undefined} data-static={t$().locked ? '' : undefined} style={{ '--x': t$().x, '--y': t$().y, '--w': t$().w, '--h': t$().h, '--dx': t$().dx, '--dy': t$().dy, '--pw': t$().pw, '--ph': t$().ph, '--c': t$().color, '--i': t$().index }}>
              <header data-slot="grid-layout-handle">
                <span data-slot="grid-layout-grip" aria-hidden="true"></span>
                <b>{t$().title}</b>
              </header>
              <Show when={t$().value}>
                <strong data-slot="grid-layout-value">{t$().value}</strong>
              </Show>
              <Show when={t$().description}>
                <p data-slot="grid-layout-description">{t$().description}</p>
              </Show>
              <Show when={!t$().locked}>
                <span data-slot="grid-layout-resize" aria-hidden="true"></span>
              </Show>
            </article>
          )}
        </For>
      </div>
    </div>
  )
}
