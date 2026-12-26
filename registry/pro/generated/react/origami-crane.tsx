'use client'
// Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createOrigamiCrane } from '@uispace/pro/origami-crane'

export interface OrigamiCraneProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function OrigamiCrane(props: OrigamiCraneProps) {
  const [controller] = useState(() => createOrigamiCrane({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'origami-crane', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="origami-crane" data-us="" ref={root} className={props.className}>
      <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
      <div data-slot="origami-crane-content">{props.children}</div>
    </div>
  )
}
