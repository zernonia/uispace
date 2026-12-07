'use client'
// Generated from registry/pro/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
// A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSilk } from '@uiverse/pro/silk'

export interface SilkProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Silk(props: SilkProps) {
  const [controller] = useState(() => createSilk({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="silk" ref={root}>
      <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
      <div data-slot="silk-content">{props.children}</div>
    </div>
  )
}
