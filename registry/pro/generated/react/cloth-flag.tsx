'use client'
// Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
// A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createClothFlag } from '@uiverse/pro/cloth-flag'

export interface ClothFlagProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function ClothFlag(props: ClothFlagProps) {
  const [controller] = useState(() => createClothFlag({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="cloth-flag" ref={root}>
      <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
      <div data-slot="cloth-flag-content">{props.children}</div>
    </div>
  )
}
