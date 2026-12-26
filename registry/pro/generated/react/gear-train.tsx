'use client'
// Generated from registry/pro/gear-train/gear-train.spec.mjs: edit the spec, then run `pnpm generate`.
// Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGearTrain } from '@uispace/pro/gear-train'

export interface GearTrainProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function GearTrain(props: GearTrainProps) {
  const [controller] = useState(() => createGearTrain({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gear-train', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="gear-train" data-us="" ref={root} className={props.className}>
      <canvas data-slot="gear-train-canvas" aria-hidden="true"></canvas>
      <div data-slot="gear-train-content">{props.children}</div>
    </div>
  )
}
