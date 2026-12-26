// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createColorPalette, type Swatch } from '@uispace/core/color-palette'

export interface ColorPaletteProps {
  colors: Swatch[]
  heading?: string
  onCopy?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ColorPalette(props: ColorPaletteProps) {
  const controller = createColorPalette({
    colors: props.colors,
    heading: props.heading,
    onCopy: (event) => props.onCopy?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-palette', controller: controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="color-palette" data-us="" ref={root} class={props.class}>
      <Show when={state().heading}>
        <p data-slot="color-palette-title">{state().heading}</p>
      </Show>
      <div data-slot="color-palette-swatches">
        <For each={state().swatches} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <button type="button" data-slot="color-palette-swatch" aria-label={c$().label} data-copied={c$().copied ? '' : undefined} onClick={() => controller.copy(c$().value)} style={{ '--swatch': c$().value, '--i': c$().i }}>
              <span data-slot="color-palette-name"><b>{c$().name}</b><small>{c$().note}</small></span>
            </button>
          )}
        </For>
      </div>
    </div>
  )
}
