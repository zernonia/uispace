'use client'
// Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
// A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createClothFlag } from '@uispace/pro/cloth-flag'

export interface ClothFlagProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ClothFlag(props: ClothFlagProps) {
  const [controller] = useState(() => createClothFlag({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cloth-flag', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="cloth-flag" data-us="" ref={root} className={props.className}>
      <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
      <div data-slot="cloth-flag-content">{props.children}</div>
    </div>
  )
}
