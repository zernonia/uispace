'use client'
// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'

export interface AvatarStackProps {
  items: Avatar[]
  max?: number

  /** Added to the root element's classes. */
  className?: string
}

export function AvatarStack(props: AvatarStackProps) {
  const [controller] = useState(() => createAvatarStack({ items: props.items, max: props.max }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'avatar-stack', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="avatar-stack" data-us="" ref={root} className={props.className}>
      {state.shown.map((person) => (
        <span key={person.id} data-slot="avatar-stack-item" role="img" title={person.name} aria-label={person.name} style={{ '--avatar-color': person.color } as CSSProperties}>
          {person.src ? (
            <img data-slot="avatar-stack-image" alt="" draggable="false" decoding="async" src={person.src} />
          ) : null}
          {person.initials}
        </span>
      ))}
      {state.more > 0 ? (
        <span data-slot="avatar-stack-more">{state.moreLabel}</span>
      ) : null}
    </div>
  )
}
