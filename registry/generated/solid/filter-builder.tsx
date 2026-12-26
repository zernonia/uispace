// Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
// Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'

export interface FilterBuilderProps {
  fields: FilterField[]
  value?: FilterGroup
  depth?: number
  onValueChange?: (event: { value: FilterGroup; count: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FilterBuilder(props: FilterBuilderProps) {
  const controller = createFilterBuilder({
    fields: props.fields,
    value: props.value,
    depth: props.depth,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.fields, (value) => controller.setFields(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.depth, (value) => controller.setDepth(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'filter-builder', controller: controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="filter-builder" role="group" aria-label="Filters" data-us="" ref={root} class={props.class}>
      <ul data-slot="filter-builder-rows">
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li data-slot="filter-builder-row" data-level={r$().level} data-start={r$().start} data-end={r$().end}>
              <div data-slot="filter-builder-line" data-group={r$().group ? '' : undefined}>
                <Show when={r$().canJoin} fallback={<span data-slot="filter-builder-lead">{r$().lead}</span>}>
                  <button type="button" data-slot="filter-builder-join" aria-label={r$().joinLabel} onClick={() => controller.toggleJoin(r$().joinId)}>{r$().lead}</button>
                </Show>
                <Show when={r$().group} fallback={<div data-slot="filter-builder-fields">
                  <span data-slot="filter-builder-select" data-for="field">
                    <select data-part="field" aria-label="Field" data-rule={r$().id} data-value={r$().field}>
                      <For each={state().fields} keyed={(o: any) => o.value}>
                        {(o$: () => any) => (
                          <option value={o$().value}>{o$().label}</option>
                        )}
                      </For>
                    </select>
                  </span>
                  <span data-slot="filter-builder-select" data-for="op">
                    <select data-part="op" aria-label="Condition" data-rule={r$().id} data-value={r$().op}>
                      <For each={r$().ops} keyed={(o: any) => o.value}>
                        {(o$: () => any) => (
                          <option value={o$().value}>{o$().label}</option>
                        )}
                      </For>
                    </select>
                  </span>
                  <Show when={r$().kind === 'choice'}>
                    <span data-slot="filter-builder-select" data-for="value">
                      <select data-part="value" aria-label="Value" data-rule={r$().id} data-value={r$().value}>
                        <For each={r$().choices} keyed={(o: any) => o.value}>
                          {(o$: () => any) => (
                            <option value={o$().value}>{o$().label}</option>
                          )}
                        </For>
                      </select>
                    </span>
                  </Show>
                  <Show when={r$().kind === 'input'}>
                    <input data-slot="filter-builder-value" data-part="value" placeholder="Value" aria-label="Value" data-rule={r$().id} data-value={r$().value} type={r$().input} />
                  </Show>
                </div>}>
                  <span data-slot="filter-builder-group">{r$().name}</span>
                </Show>
                <Show when={r$().group}>
                  <button type="button" data-slot="filter-builder-add" data-to={r$().id} onClick={() => controller.addRule(r$().id)}>Add rule</button>
                </Show>
                <Show when={r$().deep}>
                  <button type="button" data-slot="filter-builder-add" onClick={() => controller.addGroup(r$().id)}>Add group</button>
                </Show>
                <button type="button" data-slot="filter-builder-remove" aria-label={r$().removeLabel} onClick={() => controller.remove(r$().id)}></button>
              </div>
            </li>
          )}
        </For>
      </ul>
      <Show when={state().empty}>
        <p data-slot="filter-builder-empty">No rules yet: everything is shown.</p>
      </Show>
      <footer data-slot="filter-builder-foot">
        <button type="button" data-slot="filter-builder-add" onClick={() => controller.addRule('root')}>Add rule</button>
        <Show when={state().canGroup}>
          <button type="button" data-slot="filter-builder-add" onClick={() => controller.addGroup('root')}>Add group</button>
        </Show>
        <span data-slot="filter-builder-count" aria-live="polite">{state().summary}</span>
      </footer>
    </section>
  )
}
