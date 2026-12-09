// Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createVinylPlayer } from '@uiverse/pro/vinyl-player'

export interface VinylPlayerProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function VinylPlayer(props: VinylPlayerProps) {
  const controller = createVinylPlayer({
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
    <div data-slot="vinyl-player" ref={root}>
      <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
      <div data-slot="vinyl-player-content">{props.children}</div>
    </div>
  )
}
