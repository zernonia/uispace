'use client'
// Generated from registry/pro/dna-helix/dna-helix.spec.mjs: edit the spec, then run `pnpm generate`.
// A double helix of glossy beads and rungs; the pointer tilts it and holding unwinds it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createDnaHelix } from '@uispace/pro/dna-helix'

export interface DnaHelixProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function DnaHelix(props: DnaHelixProps) {
  const [controller] = useState(() => createDnaHelix({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dna-helix', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dna-helix" ref={root}>
      <canvas data-slot="dna-helix-canvas" aria-hidden="true"></canvas>
      <div data-slot="dna-helix-content">{props.children}</div>
    </div>
  )
}
