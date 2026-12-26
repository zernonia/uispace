// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createBlossomPicker } from '@uispace/core/blossom-picker'

export interface BlossomPickerProps {
  hues?: number[]
  pastels?: number[]
  selected?: number
  shade?: number
  closed?: boolean
  onChange?: (event: { color: string; hex: string; index: number; shade: number }) => void
  onOpenChange?: (event: { open: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BlossomPicker(props: BlossomPickerProps) {
  const controller = createBlossomPicker({
    hues: props.hues,
    pastels: props.pastels,
    selected: props.selected,
    shade: props.shade,
    closed: props.closed,
    onChange: (event) => props.onChange?.(event),
    onOpenChange: (event) => props.onOpenChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.hues, (value) => controller.setHues(value))
  createEffect(() => props.pastels, (value) => controller.setPastels(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.shade, (value) => controller.setShade(value))
  createEffect(() => props.closed, (value) => controller.setClosed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blossom-picker', controller: controller, agent: {'actions':{'pick':'Pick a colour by its petal index (outer petals first).','shadeTo':'Set the shade from 0 (lightest) to 100 (darkest).','toggle':'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="blossom-picker" data-us="" ref={root} data-closed={state().open ? undefined : ''} class={props.class} style={{ '--blossom': state().color, '--blossom-base': state().base, '--blossom-light': state().light, '--blossom-dark': state().dark, '--blossom-thumb': state().thumb }}>
      <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
        <For each={state().petals} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <button type="button" data-slot="blossom-picker-petal" role="radio" aria-hidden={state().open ? undefined : 'true'} data-ring={x$().ring} aria-checked={x$().on ? 'true' : 'false'} aria-label={x$().label} title={x$().label} tabindex={x$().tab} onClick={() => controller.pick(x$().i)} style={{ '--angle': x$().angle, '--petal': x$().color, '--din': x$().din, '--dout': x$().dout }}></button>
          )}
        </For>
      </div>
      <button type="button" data-slot="blossom-picker-center" aria-expanded={state().open ? 'true' : 'false'} aria-label={state().toggleLabel} onClick={() => controller.toggle()}></button>
      <div data-slot="blossom-picker-arc">
        <span data-slot="blossom-picker-thumb" role="slider" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" tabindex={state().open ? 0 : -1} aria-hidden={state().open ? undefined : 'true'} aria-valuenow={state().shade} aria-valuetext={state().shadeText}></span>
      </div>
      <output data-slot="blossom-picker-value" aria-live="polite">
        <span aria-hidden="true"></span>
        <b>{state().hex}</b>
        <small>{state().name}{' · '}{state().shadeText}</small>
      </output>
    </div>
  )
}
