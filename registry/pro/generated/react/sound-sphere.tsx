'use client'
// Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSoundSphere } from '@uispace/pro/sound-sphere'

export interface SoundSphereProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SoundSphere(props: SoundSphereProps) {
  const [controller] = useState(() => createSoundSphere({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sound-sphere', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sound-sphere" data-us="" ref={root} className={props.className}>
      <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="sound-sphere-content">{props.children}</div>
    </div>
  )
}
