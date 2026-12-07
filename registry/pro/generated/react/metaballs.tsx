'use client'
// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createMetaballs } from '@uiverse/pro/metaballs'

export interface MetaballsProps {
  colors?: string[]

  children?: ReactNode
}

export function Metaballs(props: MetaballsProps) {
  const [controller] = useState(() => createMetaballs({ colors: props.colors }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="metaballs" ref={root}>
      <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
      <div data-slot="metaballs-content">{props.children}</div>
    </div>
  )
}
