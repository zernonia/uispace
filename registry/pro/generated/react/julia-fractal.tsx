'use client'
// Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
// An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createJuliaFractal } from '@uiverse/pro/julia-fractal'

export interface JuliaFractalProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function JuliaFractal(props: JuliaFractalProps) {
  const [controller] = useState(() => createJuliaFractal({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="julia-fractal" ref={root}>
      <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
      <div data-slot="julia-fractal-content">{props.children}</div>
    </div>
  )
}
