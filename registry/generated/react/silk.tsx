'use client'
// Generated from registry/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
// A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSilk } from '@uispace/scenes/silk'

export interface SilkProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Silk(props: SilkProps) {
  const [controller] = useState(() => createSilk({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'silk', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="silk" data-us="" ref={root} className={props.className}>
      <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
      <div data-slot="silk-content">{props.children}</div>
    </div>
  )
}
