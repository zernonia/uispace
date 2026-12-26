'use client'
// Generated from registry/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSakura } from '@uispace/scenes/sakura'

export interface SakuraProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Sakura(props: SakuraProps) {
  const [controller] = useState(() => createSakura({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sakura', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sakura" data-us="" ref={root} className={props.className}>
      <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
      <div data-slot="sakura-content">{props.children}</div>
    </div>
  )
}
