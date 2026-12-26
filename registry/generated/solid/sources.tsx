// Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
// The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createSources, type Source } from '@uispace/core/sources'

export interface SourcesProps {
  items: Source[]
  open?: boolean

  /** Added to the root element's classes. */
  class?: string
}

export function Sources(props: SourcesProps) {
  const controller = createSources({
    items: props.items,
    open: props.open,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.open, (value) => controller.setOpen(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sources', controller: controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="sources" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <button type="button" data-slot="sources-trigger" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="sources-stack" aria-hidden="true">
          <For each={state().rows.slice(0, 4)} keyed={(row: any) => row.id}>
            {(row$: () => any) => (
              <i style={{ '--hue': row$().hue }}>{row$().initial}</i>
            )}
          </For>
        </span>
        <span>{state().label}</span>
        <span data-slot="sources-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sources-panel">
        <ol data-slot="sources-list">
          <For each={state().rows} keyed={(row: any) => row.id}>
            {(row$: () => any) => (
              <li style={{ '--i': row$().index }}>
                <a data-slot="sources-link" target="_blank" rel="noopener" href={row$().url}>
                  <i aria-hidden="true" style={{ '--hue': row$().hue }}>{row$().initial}</i>
                  <span><b>{row$().title}</b><small>{row$().host}</small></span>
                </a>
              </li>
            )}
          </For>
        </ol>
      </div>
    </div>
  )
}
