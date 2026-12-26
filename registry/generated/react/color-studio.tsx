'use client'
// Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function ColorStudio(props: ColorStudioProps) {
  const [controller] = useState(() => createColorStudio({ heading: props.heading, subheading: props.subheading, colors: props.colors, max: props.max }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'color-studio', controller: controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="color-studio" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="color-studio-grid">
        <article data-slot="block-panel" data-panel="pick">
          <header data-slot="block-panel-head"><h3>Pick a colour</h3></header>
          <BlossomPicker onChange={($event) => controller.pick($event.hex)} />
          <button type="button" data-slot="button" disabled={!state.canAdd} onClick={() => controller.add()} style={{ '--swatch': state.hex } as CSSProperties}><i aria-hidden="true"></i>{state.addLabel}</button>
        </article>
        <ColorPalette colors={state.swatches} heading={state.paletteHeading} />
      </div>
    </section>
  )
}
