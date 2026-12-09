'use client'
// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createToriiDusk } from '@uiverse/pro/torii-dusk'

export interface ToriiDuskProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function ToriiDusk(props: ToriiDuskProps) {
  const [controller] = useState(() => createToriiDusk({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="torii-dusk" ref={root}>
      <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
      <div data-slot="torii-dusk-content">{props.children}</div>
    </div>
  )
}
