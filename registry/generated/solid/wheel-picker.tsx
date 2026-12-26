// Generated from registry/wheel-picker/wheel-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createWheelPicker, type WheelColumn } from '@uispace/core/wheel-picker'

export interface WheelPickerProps {
  columns: WheelColumn[]
  value?: string[]
  label?: string
  onValueChange?: (event: { value: string[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function WheelPicker(props: WheelPickerProps) {
  const controller = createWheelPicker({
    columns: props.columns,
    value: props.value,
    label: props.label,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'wheel-picker', controller: controller, agent: {'actions':{'pick':'Turn a column to a value: pass the column id and the value.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="wheel-picker" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().columns} keyed={(c: any) => c.id}>
        {(c$: () => any) => (
          <div data-slot="wheel-picker-column" role="spinbutton" tabindex="0" aria-valuemin="0" data-id={c$().id} aria-label={c$().label} aria-valuenow={c$().index} aria-valuemax={c$().last} aria-valuetext={c$().text}>
            <div data-slot="wheel-picker-drum" aria-hidden="true">
              <For each={c$().options} keyed={(o: any) => o.id}>
                {(o$: () => any) => (
                  <span data-slot="wheel-picker-option" data-active={o$().on ? '' : undefined} style={{ '--i': o$().i }}>{o$().label}</span>
                )}
              </For>
            </div>
          </div>
        )}
      </For>
    </div>
  )
}
