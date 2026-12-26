'use client'
// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createMarquee } from '@uispace/core/marquee'

export interface MarqueeProps {
  items: string[]
  speed?: number

  /** Added to the root element's classes. */
  className?: string
}

export function Marquee(props: MarqueeProps) {
  const [controller] = useState(() => createMarquee({ items: props.items, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'marquee', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="marquee" data-us="" ref={root} className={props.className}>
      <div data-slot="marquee-track">
        {state.loop.map((entry) => (
          <span key={entry.key} data-slot="marquee-item" aria-hidden={entry.copy ? 'true' : undefined}>{entry.item}</span>
        ))}
      </div>
    </div>
  )
}
