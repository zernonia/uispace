'use client'
// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createConfetti } from '@uispace/core/confetti'

export interface ConfettiProps {
  colors?: string[]

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Confetti(props: ConfettiProps) {
  const [controller] = useState(() => createConfetti({ colors: props.colors }))
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'confetti', controller: controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="confetti" data-us="" ref={root} className={props.className}>
      <canvas data-slot="confetti-canvas" hidden aria-hidden="true"></canvas>
      {props.children}
    </span>
  )
}
