'use client'
// Generated from registry/pro/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSakura } from '@uiverse/pro/sakura'

export interface SakuraProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Sakura(props: SakuraProps) {
  const [controller] = useState(() => createSakura({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sakura" ref={root}>
      <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
      <div data-slot="sakura-content">{props.children}</div>
    </div>
  )
}
