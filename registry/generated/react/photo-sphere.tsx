'use client'
// Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'

export interface PhotoSphereProps {
  items: SpherePhoto[]
  spin?: number
  label?: string
  onSelect?: (event: { item: SpherePhoto }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PhotoSphere(props: PhotoSphereProps) {
  const [controller] = useState(() => createPhotoSphere({ items: props.items, spin: props.spin, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setSpin(props.spin), [controller, props.spin])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'photo-sphere', controller: controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="photo-sphere" role="group" data-us="" ref={root} aria-label={state.label} data-picked={state.picked ? '' : undefined} className={props.className}>
      <div data-slot="photo-sphere-ball">
        {state.tiles.map((t) => (
          <button key={t.key} type="button" data-slot="photo-sphere-tile" data-at={t.at} tabIndex={t.real ? 0 : -1} aria-hidden={t.real ? undefined : 'true'} aria-label={t.label} data-on={t.on ? '' : undefined} onClick={() => controller.pick(t.id, t.at)} style={{ '--lon': t.lon, '--lat': t.lat } as CSSProperties}>
            <img alt="" draggable="false" decoding="async" src={t.image} />
          </button>
        ))}
      </div>
      <p data-slot="photo-sphere-label" role="status">{state.picked}</p>
    </div>
  )
}
