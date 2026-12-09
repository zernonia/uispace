'use client'
// Generated from registry/pro/gel-button/gel-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createGelButton } from '@uiverse/pro/gel-button'

export interface GelButtonProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function GelButton(props: GelButtonProps) {
  const [controller] = useState(() => createGelButton({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="gel-button" ref={root}>
      <canvas data-slot="gel-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="gel-button-content">{props.children}</div>
    </div>
  )
}
