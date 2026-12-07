'use client'
// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createConfetti } from '@uiverse/core/confetti'

export interface ConfettiProps {
  colors?: string[]

  children?: ReactNode
}

export function Confetti(props: ConfettiProps) {
  const [controller] = useState(() => createConfetti({ colors: props.colors }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="confetti" ref={root}>
      <canvas data-slot="confetti-canvas" aria-hidden="true"></canvas>
      {props.children}
    </span>
  )
}
