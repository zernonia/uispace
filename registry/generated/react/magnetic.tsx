'use client'
// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createMagnetic } from '@uiverse/core/magnetic'

export interface MagneticProps {
  strength?: number

  children?: ReactNode
}

export function Magnetic(props: MagneticProps) {
  const [controller] = useState(() => createMagnetic({ strength: props.strength }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setStrength(props.strength), [controller, props.strength])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="magnetic" ref={root}><span data-slot="magnetic-content">{props.children}</span></span>
  )
}
