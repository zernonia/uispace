'use client'
// Generated from registry/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createFlowLines } from '@uispace/scenes/flow-lines'

export interface FlowLinesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function FlowLines(props: FlowLinesProps) {
  const [controller] = useState(() => createFlowLines({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flow-lines', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flow-lines" data-us="" ref={root} className={props.className}>
      <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="flow-lines-content">{props.children}</div>
    </div>
  )
}
