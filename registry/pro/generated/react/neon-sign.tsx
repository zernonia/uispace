'use client'
// Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
// Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createNeonSign } from '@uispace/pro/neon-sign'

export interface NeonSignProps {
  colors?: string[]
  speed?: number
  text?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function NeonSign(props: NeonSignProps) {
  const [controller] = useState(() => createNeonSign({ colors: props.colors, speed: props.speed, text: props.text }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'neon-sign', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="neon-sign" data-us="" ref={root} className={props.className}>
      <canvas data-slot="neon-sign-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-sign-content">{props.children}</div>
    </div>
  )
}
