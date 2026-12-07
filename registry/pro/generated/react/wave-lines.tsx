'use client'
// Generated from registry/pro/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createWaveLines } from '@uiverse/pro/wave-lines'

export interface WaveLinesProps {
  color?: string

  children?: ReactNode
}

export function WaveLines(props: WaveLinesProps) {
  const [controller] = useState(() => createWaveLines({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="wave-lines" ref={root}>
      <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="wave-lines-content">{props.children}</div>
    </div>
  )
}
