'use client'
// Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPaperBoat } from '@uispace/pro/paper-boat'

export interface PaperBoatProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function PaperBoat(props: PaperBoatProps) {
  const [controller] = useState(() => createPaperBoat({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'paper-boat', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="paper-boat" data-us="" ref={root} className={props.className}>
      <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
      <div data-slot="paper-boat-content">{props.children}</div>
    </div>
  )
}
