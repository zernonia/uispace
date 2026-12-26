// Generated from registry/settings-list/settings-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSettingsList, type SettingsGroup } from '@uispace/core/settings-list'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface SettingsListProps {
  groups: SettingsGroup[]
  onChange?: (event: { id: string; value: boolean | string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsList(props: SettingsListProps) {
  const controller = createSettingsList({
    groups: props.groups,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.groups, (value) => controller.setGroups(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-list', controller: controller, agent: {'actions':{'flip':'Switch a setting on or off: pass its id.','choose':'Set a choice: pass the setting id and the value.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="settings-list" data-us="" ref={root} class={props.class}>
      <For each={state().groups} keyed={(g: any) => g.id}>
        {(g$: () => any) => (
          <section data-slot="settings-list-group">
            <h4>{g$().label}</h4>
            <For each={g$().items} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <div data-slot="settings-list-row" style={{ '--i': s$().i }}>
                  <span data-slot="settings-list-text">
                    <b>
                      {s$().label}
                      <Show when={s$().saved}>
                        <em data-slot="settings-list-saved" role="status">Saved</em>
                      </Show>
                    </b>
                    <small>{s$().text}</small>
                  </span>
                  <Show when={s$().isSwitch}>
                    <button type="button" role="switch" data-slot="settings-list-switch" aria-checked={s$().on ? 'true' : 'false'} aria-label={s$().label} onClick={() => controller.flip(s$().id)}><i></i></button>
                  </Show>
                  <Show when={s$().isChoice}>
                    <SegmentedControl data-part="settings-list-choice" aria-label={s$().label} value={s$().pick} onValueChange={($value: any) => controller.choose(s$().id, $value)}>
                      <SegmentedControlIndicator></SegmentedControlIndicator>
                      <For each={s$().options} keyed={(o: any) => o.id}>
                        {(o$: () => any) => (
                          <SegmentedControlItem value={o$().id}>{o$().label}</SegmentedControlItem>
                        )}
                      </For>
                    </SegmentedControl>
                  </Show>
                </div>
              )}
            </For>
          </section>
        )}
      </For>
    </div>
  )
}
