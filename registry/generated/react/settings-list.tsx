'use client'
// Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface SettingsListProps {
  groups: SettingsGroup[]
  onChange?: (event: { id: string; value: boolean | string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SettingsList(props: SettingsListProps) {
  const [controller] = useState(() => createSettingsList({ groups: props.groups }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-list', controller: controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="settings-list" data-us="" ref={root} className={props.className}>
      {state.groups.map((g) => (
        <section key={g.id} data-slot="settings-list-group">
          <h4>{g.label}</h4>
          {g.items.map((s) => (
            <div key={s.id} data-slot="settings-list-row" style={{ '--i': s.i } as CSSProperties}>
              <span data-slot="settings-list-text">
                <b>
                  {s.label}
                  {s.saved ? (
                    <em data-slot="settings-list-saved" role="status">Saved</em>
                  ) : null}
                </b>
                <small>{s.text}</small>
              </span>
              {s.isSwitch ? (
                <button type="button" role="switch" data-slot="settings-list-switch" aria-checked={s.on ? 'true' : 'false'} aria-label={s.label} onClick={() => controller.flip(s.id)}><i></i></button>
              ) : null}
              {s.isChoice ? (
                <SegmentedControl data-part="settings-list-choice" aria-label={s.label} value={s.pick} onValueChange={($value: any) => controller.choose(s.id, $value)}>
                  <SegmentedControlIndicator></SegmentedControlIndicator>
                  {s.options.map((o) => (
                    <SegmentedControlItem key={o.id} value={o.id}>{o.label}</SegmentedControlItem>
                  ))}
                </SegmentedControl>
              ) : null}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
