'use client'
// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createColorPalette, type Swatch } from '@uispace/core/color-palette'

export interface ColorPaletteProps {
  colors: Swatch[]
  heading?: string
  onCopy?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ColorPalette(props: ColorPaletteProps) {
  const [controller] = useState(() => createColorPalette({ colors: props.colors, heading: props.heading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCopy: props.onCopy })
  })
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'color-palette', controller: controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="color-palette" data-us="" ref={root} className={props.className}>
      {state.heading ? (
        <p data-slot="color-palette-title">{state.heading}</p>
      ) : null}
      <div data-slot="color-palette-swatches">
        {state.swatches.map((c) => (
          <button key={c.id} type="button" data-slot="color-palette-swatch" aria-label={c.label} data-copied={c.copied ? '' : undefined} onClick={() => controller.copy(c.value)} style={{ '--swatch': c.value, '--i': c.i } as CSSProperties}>
            <span data-slot="color-palette-name"><b>{c.name}</b><small>{c.note}</small></span>
          </button>
        ))}
      </div>
    </div>
  )
}
