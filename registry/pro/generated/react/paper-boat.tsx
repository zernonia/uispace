'use client'
// Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createPaperBoat } from '@uiverse/pro/paper-boat'

export interface PaperBoatProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function PaperBoat(props: PaperBoatProps) {
  const [controller] = useState(() => createPaperBoat({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="paper-boat" ref={root}>
      <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
      <div data-slot="paper-boat-content">{props.children}</div>
    </div>
  )
}
