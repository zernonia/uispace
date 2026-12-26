'use client'
// Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
// Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'

export interface FilterBuilderProps {
  fields: FilterField[]
  value?: FilterGroup
  depth?: number
  onValueChange?: (event: { value: FilterGroup; count: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FilterBuilder(props: FilterBuilderProps) {
  const [controller] = useState(() => createFilterBuilder({ fields: props.fields, value: props.value, depth: props.depth }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setFields(props.fields), [controller, props.fields])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setDepth(props.depth), [controller, props.depth])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'filter-builder', controller: controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="filter-builder" role="group" aria-label="Filters" data-us="" ref={root} className={props.className}>
      <ul data-slot="filter-builder-rows">
        {state.rows.map((r) => (
          <li key={r.id} data-slot="filter-builder-row" data-level={r.level} data-start={r.start} data-end={r.end}>
            <div data-slot="filter-builder-line" data-group={r.group ? '' : undefined}>
              {r.canJoin ? (
                <button type="button" data-slot="filter-builder-join" aria-label={r.joinLabel} onClick={() => controller.toggleJoin(r.joinId)}>{r.lead}</button>
              ) : (
                <span data-slot="filter-builder-lead">{r.lead}</span>
              )}
              {r.group ? (
                <span data-slot="filter-builder-group">{r.name}</span>
              ) : (
                <div data-slot="filter-builder-fields">
                  <span data-slot="filter-builder-select" data-for="field">
                    <select data-part="field" aria-label="Field" data-rule={r.id} data-value={r.field}>
                      {state.fields.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </span>
                  <span data-slot="filter-builder-select" data-for="op">
                    <select data-part="op" aria-label="Condition" data-rule={r.id} data-value={r.op}>
                      {r.ops.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </span>
                  {r.kind === 'choice' ? (
                    <span data-slot="filter-builder-select" data-for="value">
                      <select data-part="value" aria-label="Value" data-rule={r.id} data-value={r.value}>
                        {r.choices.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </span>
                  ) : null}
                  {r.kind === 'input' ? (
                    <input data-slot="filter-builder-value" data-part="value" placeholder="Value" aria-label="Value" data-rule={r.id} data-value={r.value} type={r.input} />
                  ) : null}
                </div>
              )}
              {r.group ? (
                <button type="button" data-slot="filter-builder-add" data-to={r.id} onClick={() => controller.addRule(r.id)}>Add rule</button>
              ) : null}
              {r.deep ? (
                <button type="button" data-slot="filter-builder-add" onClick={() => controller.addGroup(r.id)}>Add group</button>
              ) : null}
              <button type="button" data-slot="filter-builder-remove" aria-label={r.removeLabel} onClick={() => controller.remove(r.id)}></button>
            </div>
          </li>
        ))}
      </ul>
      {state.empty ? (
        <p data-slot="filter-builder-empty">No rules yet: everything is shown.</p>
      ) : null}
      <footer data-slot="filter-builder-foot">
        <button type="button" data-slot="filter-builder-add" onClick={() => controller.addRule('root')}>Add rule</button>
        {state.canGroup ? (
          <button type="button" data-slot="filter-builder-add" onClick={() => controller.addGroup('root')}>Add group</button>
        ) : null}
        <span data-slot="filter-builder-count" aria-live="polite">{state.summary}</span>
      </footer>
    </section>
  )
}
