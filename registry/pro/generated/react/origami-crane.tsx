'use client'
// Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createOrigamiCrane } from '@uiverse/pro/origami-crane'

export interface OrigamiCraneProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function OrigamiCrane(props: OrigamiCraneProps) {
  const [controller] = useState(() => createOrigamiCrane({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="origami-crane" ref={root}>
      <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
      <div data-slot="origami-crane-content">{props.children}</div>
    </div>
  )
}
