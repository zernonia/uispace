'use client'
// Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCodeRain } from '@uispace/pro/code-rain'

export interface CodeRainProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function CodeRain(props: CodeRainProps) {
  const [controller] = useState(() => createCodeRain({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'code-rain', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="code-rain" data-us="" ref={root} className={props.className}>
      <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
      <div data-slot="code-rain-content">{props.children}</div>
    </div>
  )
}
