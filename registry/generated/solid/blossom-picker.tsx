// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createBlossomPicker } from '@uiverse/core/blossom-picker'

export interface BlossomPickerProps {
  hues?: number[]
  pastels?: number[]
  selected?: number
  shade?: number
  onChange?: (event: { color: string; hex: string; index: number; shade: number }) => void
}

export function BlossomPicker(props: BlossomPickerProps) {
  const controller = createBlossomPicker({
    hues: props.hues,
    pastels: props.pastels,
    selected: props.selected,
    shade: props.shade,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.hues, (value) => controller.setHues(value))
  createEffect(() => props.pastels, (value) => controller.setPastels(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.shade, (value) => controller.setShade(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="blossom-picker" ref={root} style={{ '--blossom': state().color, '--blossom-base': state().base, '--blossom-light': state().light, '--blossom-dark': state().dark, '--blossom-thumb': state().thumb }}>
      <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
        <For each={state().petals} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <button type="button" data-slot="blossom-picker-petal" role="radio" data-ring={x$().ring} aria-checked={x$().on ? 'true' : 'false'} aria-label={x$().label} title={x$().label} tabindex={x$().tab} onClick={() => controller.pick(x$().i)} style={{ '--angle': x$().angle, '--petal': x$().color }}></button>
          )}
        </For>
        <span data-slot="blossom-picker-center" aria-hidden="true"></span>
      </div>
      <div data-slot="blossom-picker-arc">
        <span data-slot="blossom-picker-thumb" role="slider" tabindex="0" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" aria-valuenow={state().shade} aria-valuetext={state().shadeText}></span>
      </div>
      <output data-slot="blossom-picker-value" aria-live="polite">
        <span aria-hidden="true"></span>
        <b>{state().hex}</b>
        <small>{state().name}{' · '}{state().shadeText}</small>
      </output>
    </div>
  )
}
