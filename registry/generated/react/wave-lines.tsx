'use client'
// Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createWaveLines } from '@uispace/scenes/wave-lines'

export interface WaveLinesProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function WaveLines(props: WaveLinesProps) {
  const [controller] = useState(() => createWaveLines({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'wave-lines', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="wave-lines" data-us="" ref={root} className={props.className}>
      <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="wave-lines-content">{props.children}</div>
    </div>
  )
}
