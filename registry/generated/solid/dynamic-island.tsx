// Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'

export interface DynamicIslandProps {
  activity?: IslandActivity | null
  expanded?: boolean
  label?: string
  onExpandedChange?: (event: { expanded: boolean }) => void
  onAction?: (event: { id: string; activity: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DynamicIsland(props: DynamicIslandProps) {
  const controller = createDynamicIsland({
    activity: props.activity,
    expanded: props.expanded,
    label: props.label,
    onExpandedChange: (event) => props.onExpandedChange?.(event),
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.activity, (value) => controller.setActivity(value))
  createEffect(() => props.expanded, (value) => controller.setExpanded(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dynamic-island', controller: controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="dynamic-island" role="region" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="dynamic-island-shell" data-open={state().open ? '' : undefined} data-kind={state().kind}>
        <For each={state().faces} keyed={(f: any) => f.id}>
          {(f$: () => any) => (
            <div data-slot="dynamic-island-face" data-face={state().open ? 'full' : state().has ? 'small' : 'rest'}>
              <Show when={state().has}>
                <button type="button" data-slot="dynamic-island-toggle" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}>
                  <Show when={state().image} fallback={<i data-slot="dynamic-island-icon" aria-hidden="true"></i>}>
                    <img alt="" decoding="async" src={state().image} />
                  </Show>
                  <span data-slot="dynamic-island-words">
                    <b>{state().title}</b>
                    <Show when={state().text}>
                      <small>{state().text}</small>
                    </Show>
                  </span>
                  <Show when={state().value}>
                    <span data-slot="dynamic-island-value">{state().value}</span>
                  </Show>
                  <Show when={state().kind === 'music'}>
                    <span data-slot="dynamic-island-beat" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                  </Show>
                </button>
              </Show>
              <Show when={state().open}>
                <div data-slot="dynamic-island-more">
                  <Show when={state().hasBar}>
                    <span data-slot="dynamic-island-bar" aria-hidden="true" style={{ '--part': state().part }}><i></i></span>
                  </Show>
                  <div data-slot="dynamic-island-actions">
                    <For each={state().actions} keyed={(a: any) => a.id}>
                      {(a$: () => any) => (
                        <button type="button" data-tone={a$().tone} onClick={() => controller.act(a$().id)}>{a$().label}</button>
                      )}
                    </For>
                  </div>
                </div>
              </Show>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
