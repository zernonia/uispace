'use client'
// Generated from registry/pro/warp-tunnel/warp-tunnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A ribbed tunnel of light rushing toward the viewer; the pointer bends it, holding goes to warp.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createWarpTunnel } from '@uispace/pro/warp-tunnel'

export interface WarpTunnelProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function WarpTunnel(props: WarpTunnelProps) {
  const [controller] = useState(() => createWarpTunnel({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'warp-tunnel', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="warp-tunnel" data-us="" ref={root} className={props.className}>
      <canvas data-slot="warp-tunnel-canvas" aria-hidden="true"></canvas>
      <div data-slot="warp-tunnel-content">{props.children}</div>
    </div>
  )
}
