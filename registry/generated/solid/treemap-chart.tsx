// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'

export interface TreemapChartProps {
  data: TreemapNode[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function TreemapChart(props: TreemapChartProps) {
  const controller = createTreemapChart({
    data: props.data,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'treemap-chart', controller: controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="treemap-chart" data-us="" ref={root} data-shown={state().shown ? '' : undefined} class={props.class}>
      <nav data-slot="treemap-chart-crumbs" aria-label="Level">
        <For each={state().crumbs} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <button type="button" data-slot="treemap-chart-crumb" aria-current={c$().last ? 'true' : undefined} disabled={c$().last} onClick={() => controller.up(c$().depth)}>{c$().label}</button>
          )}
        </For>
        <span data-slot="treemap-chart-total">{state().total}</span>
      </nav>
      <div data-slot="treemap-chart-plot" tabindex="0" role="group" aria-label={state().summary} data-depth={state().depth}>
        <div data-slot="treemap-chart-tiles">
          <For each={state().tiles} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <button type="button" tabindex="-1" data-slot="treemap-chart-tile" data-size={t$().size} data-open={t$().open ? '' : undefined} data-active={t$().active ? '' : undefined} data-dim={t$().dim ? '' : undefined} onClick={() => controller.open(t$().index)} style={{ '--x': t$().x, '--y': t$().y, '--w': t$().w, '--h': t$().h, '--c': t$().color, '--i': t$().index }}>
                <b aria-hidden="true">{t$().label}</b>
                <span data-slot="treemap-chart-value" aria-hidden="true">{t$().value}</span>
                <Show when={t$().count}>
                  <span data-slot="treemap-chart-count" aria-hidden="true">{t$().count}</span>
                </Show>
                <span data-slot="sr-only">{t$().aria}</span>
              </button>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="treemap-chart-tip" aria-hidden="true" style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.value ?? ''}</b>
            <span>{(state().tip?.share ?? '') + ' of this level'}</span>
          </div>
        </Show>
      </div>
    </figure>
  )
}
