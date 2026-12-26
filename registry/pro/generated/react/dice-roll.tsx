'use client'
// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createDiceRoll } from '@uispace/pro/dice-roll'

export interface DiceRollProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function DiceRoll(props: DiceRollProps) {
  const [controller] = useState(() => createDiceRoll({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dice-roll', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dice-roll" data-us="" ref={root} className={props.className}>
      <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
      <div data-slot="dice-roll-content">{props.children}</div>
    </div>
  )
}
