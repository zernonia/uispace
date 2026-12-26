'use client'
// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createAspectRatio } from '@uispace/core/aspect-ratio'

export interface AspectRatioProps {
  ratio?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function AspectRatio(props: AspectRatioProps) {
  const [controller] = useState(() => createAspectRatio({ ratio: props.ratio }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setRatio(props.ratio), [controller, props.ratio])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'aspect-ratio', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="aspect-ratio" data-us="" ref={root} className={props.className} style={{ '--aspect-ratio': state.ratio ?? 16 / 9 } as CSSProperties}>{props.children}</div>
  )
}
