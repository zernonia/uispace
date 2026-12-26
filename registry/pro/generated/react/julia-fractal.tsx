'use client'
// Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
// An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createJuliaFractal } from '@uispace/pro/julia-fractal'

export interface JuliaFractalProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function JuliaFractal(props: JuliaFractalProps) {
  const [controller] = useState(() => createJuliaFractal({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'julia-fractal', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="julia-fractal" data-us="" ref={root} className={props.className}>
      <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
      <div data-slot="julia-fractal-content">{props.children}</div>
    </div>
  )
}
