'use client'
// Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
// A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCoinFlip } from '@uispace/pro/coin-flip'

export interface CoinFlipProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function CoinFlip(props: CoinFlipProps) {
  const [controller] = useState(() => createCoinFlip({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'coin-flip', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="coin-flip" data-us="" ref={root} className={props.className}>
      <canvas data-slot="coin-flip-canvas" aria-hidden="true"></canvas>
      <div data-slot="coin-flip-content">{props.children}</div>
    </div>
  )
}
