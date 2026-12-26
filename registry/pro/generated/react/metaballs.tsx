'use client'
// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createMetaballs } from '@uispace/pro/metaballs'

export interface MetaballsProps {
  colors?: string[]

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Metaballs(props: MetaballsProps) {
  const [controller] = useState(() => createMetaballs({ colors: props.colors }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'metaballs', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="metaballs" data-us="" ref={root} className={props.className}>
      <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
      <div data-slot="metaballs-content">{props.children}</div>
    </div>
  )
}
