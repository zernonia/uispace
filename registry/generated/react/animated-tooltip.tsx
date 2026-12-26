'use client'
// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'

export interface AnimatedTooltipProps {
  items: TooltipPerson[]

  /** Added to the root element's classes. */
  className?: string
}

export function AnimatedTooltip(props: AnimatedTooltipProps) {
  const [controller] = useState(() => createAnimatedTooltip({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'animated-tooltip', controller: controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="animated-tooltip" data-us="" ref={root} className={props.className}>
      {state.items.map((person) => (
        <button key={person.id} type="button" data-slot="animated-tooltip-item" data-id={person.id} onFocus={() => controller.focusItem(person.id)} onBlur={() => controller.focusItem(null)} style={{ '--person-color': person.color } as CSSProperties}>
          {person.image ? (
            <img data-slot="animated-tooltip-image" alt="" draggable="false" decoding="async" src={person.image} />
          ) : null}
          <span aria-hidden="true">{person.initials}</span>
          <span data-slot="sr-only">{person.name + ', ' + person.role}</span>
          {state.hovered === person.id ? (
            <span data-slot="animated-tooltip-card" role="tooltip"><b>{person.name}</b><small>{person.role}</small></span>
          ) : null}
        </button>
      ))}
    </div>
  )
}
