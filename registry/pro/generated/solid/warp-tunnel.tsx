// Generated from registry/pro/warp-tunnel/warp-tunnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A ribbed tunnel of light rushing toward the viewer; the pointer bends it, holding goes to warp.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createWarpTunnel } from '@uiverse/pro/warp-tunnel'

export interface WarpTunnelProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function WarpTunnel(props: WarpTunnelProps) {
  const controller = createWarpTunnel({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="warp-tunnel" ref={root}>
      <canvas data-slot="warp-tunnel-canvas" aria-hidden="true"></canvas>
      <div data-slot="warp-tunnel-content">{props.children}</div>
    </div>
  )
}
