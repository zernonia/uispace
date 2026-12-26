// Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createColorStudio, type Swatch } from '@uispace/core/blocks/color-studio'
import { BlossomPicker } from './blossom-picker'
import { ColorPalette } from './color-palette'

export interface ColorStudioProps {
  heading?: string
  subheading?: string
  colors?: Swatch[]
  max?: number
  onAdd?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ColorStudio(props: ColorStudioProps) {
  const controller = createColorStudio({
    heading: props.heading,
    subheading: props.subheading,
    colors: props.colors,
    max: props.max,
    onAdd: (event) => props.onAdd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-studio', controller: controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="color-studio" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="color-studio-grid">
        <article data-slot="block-panel" data-panel="pick">
          <header data-slot="block-panel-head"><h3>Pick a colour</h3></header>
          <BlossomPicker onChange={($event) => controller.pick($event.hex)} />
          <button type="button" data-slot="button" disabled={!state().canAdd} onClick={() => controller.add()} style={{ '--swatch': state().hex }}><i aria-hidden="true"></i>{state().addLabel}</button>
        </article>
        <ColorPalette colors={state().swatches} heading={state().paletteHeading} />
      </div>
    </section>
  )
}
