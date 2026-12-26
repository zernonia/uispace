'use client'
// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createParticleText } from '@uispace/pro/particle-text'

export interface ParticleTextProps {
  text: string
  color?: string

  /** Added to the root element's classes. */
  className?: string
}

export function ParticleText(props: ParticleTextProps) {
  const [controller] = useState(() => createParticleText({ text: props.text, color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'particle-text', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="particle-text" role="img" data-us="" ref={root} aria-label={state.text} className={props.className}>
      <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
    </div>
  )
}
