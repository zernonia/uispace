'use client'
// Generated from registry/pro/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createFlowLines } from '@uiverse/pro/flow-lines'

export interface FlowLinesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function FlowLines(props: FlowLinesProps) {
  const [controller] = useState(() => createFlowLines({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flow-lines" ref={root}>
      <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="flow-lines-content">{props.children}</div>
    </div>
  )
}
