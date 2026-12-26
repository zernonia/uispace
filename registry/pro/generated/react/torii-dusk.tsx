'use client'
// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createToriiDusk } from '@uispace/pro/torii-dusk'

export interface ToriiDuskProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ToriiDusk(props: ToriiDuskProps) {
  const [controller] = useState(() => createToriiDusk({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'torii-dusk', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="torii-dusk" data-us="" ref={root} className={props.className}>
      <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
      <div data-slot="torii-dusk-content">{props.children}</div>
    </div>
  )
}
