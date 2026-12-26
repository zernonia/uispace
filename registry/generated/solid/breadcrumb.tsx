// Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
// A trail of links to the current page; long trails fold their middle into an ellipsis.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBreadcrumb, type Crumb } from '@uispace/core/breadcrumb'

export interface BreadcrumbProps {
  items: Crumb[]
  max?: number

  /** Added to the root element's classes. */
  class?: string
}

export function Breadcrumb(props: BreadcrumbProps) {
  const controller = createBreadcrumb({
    items: props.items,
    max: props.max,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['nav']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'breadcrumb', controller: controller, agent: {'actions':{'expand':'Show the folded middle of the trail.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumb-nav" data-us="" ref={root} class={props.class}>
      <ol data-slot="breadcrumb">
        <For each={state().entries} keyed={(crumb: any) => crumb.id}>
          {(crumb$: () => any) => (
            <li data-slot="breadcrumb-item">
              <Show when={crumb$().ellipsis} fallback={<>
                <Show when={crumb$().current} fallback={<a data-slot="breadcrumb-link" href={crumb$().href ?? '#'}>{crumb$().label}</a>}>
                  <span aria-current="page" data-slot="breadcrumb-page">{crumb$().label}</span>
                </Show>
              </>}>
                <button type="button" data-slot="breadcrumb-ellipsis" aria-label="Show the full path" onClick={() => controller.expand()}>…</button>
              </Show>
            </li>
          )}
        </For>
      </ol>
    </nav>
  )
}
