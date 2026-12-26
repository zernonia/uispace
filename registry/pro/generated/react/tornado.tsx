'use client'
// Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createTornado } from '@uispace/pro/tornado'

export interface TornadoProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Tornado(props: TornadoProps) {
  const [controller] = useState(() => createTornado({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'tornado', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="tornado" data-us="" ref={root} className={props.className}>
      <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
      <div data-slot="tornado-content">{props.children}</div>
    </div>
  )
}
