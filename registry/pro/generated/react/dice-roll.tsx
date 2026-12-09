'use client'
// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createDiceRoll } from '@uiverse/pro/dice-roll'

export interface DiceRollProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function DiceRoll(props: DiceRollProps) {
  const [controller] = useState(() => createDiceRoll({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dice-roll" ref={root}>
      <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
      <div data-slot="dice-roll-content">{props.children}</div>
    </div>
  )
}
