'use client'
// Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
// Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'

export interface FallingTagsProps {
  items: FallingTag[]
  gravity?: number
  bounce?: number
  label?: string
  onSelect?: (event: { item: FallingTag }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FallingTags(props: FallingTagsProps) {
  const [controller] = useState(() => createFallingTags({ items: props.items, gravity: props.gravity, bounce: props.bounce, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setGravity(props.gravity), [controller, props.gravity])
  useEffect(() => controller.setBounce(props.bounce), [controller, props.bounce])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'falling-tags', controller: controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="falling-tags" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.items.map((x) => (
        <button key={x.id} type="button" data-slot="falling-tags-tag" data-id={x.id} data-tinted={x.color ? '' : undefined} onClick={() => controller.pick(x.id)} style={{ '--tint': x.color ?? '' } as CSSProperties}>
          {x.image ? (
            <img alt="" draggable="false" decoding="async" src={x.image ?? ''} />
          ) : null}
          {x.icon ? (
            <i aria-hidden="true">{x.icon ?? ''}</i>
          ) : null}
          <span>{x.label}</span>
        </button>
      ))}
    </div>
  )
}
