'use client'
// Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'

export interface PersonaGroupProps {
  people: PersonaPerson[]
  speaking?: string | null
  label?: string
  onSelect?: (event: { person: PersonaPerson }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PersonaGroup(props: PersonaGroupProps) {
  const [controller] = useState(() => createPersonaGroup({ people: props.people, speaking: props.speaking, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['ul']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => controller.setSpeaking(props.speaking), [controller, props.speaking])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'persona-group', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <ul data-slot="persona-group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.items.map((one) => (
        <li key={one.id}>
          <button type="button" data-slot="persona-group-item" data-id={one.id} data-speaking={one.speaking ? '' : undefined} aria-label={one.says}>
            <span data-slot="persona-group-face">
              <img data-slot="persona-picture" alt="" draggable="false" src={one.src} />
            </span>
            <span data-slot="persona-group-name">{one.text}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
