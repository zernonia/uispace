'use client'
// Generated from registry/pro/liquid-chrome/liquid-chrome.spec.mjs: edit the spec, then run `pnpm generate`.
// A molten chrome surface reflecting the theme colours; the pointer dents it, holding ripples it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLiquidChrome } from '@uiverse/pro/liquid-chrome'

export interface LiquidChromeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function LiquidChrome(props: LiquidChromeProps) {
  const [controller] = useState(() => createLiquidChrome({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="liquid-chrome" ref={root}>
      <canvas data-slot="liquid-chrome-canvas" aria-hidden="true"></canvas>
      <div data-slot="liquid-chrome-content">{props.children}</div>
    </div>
  )
}
