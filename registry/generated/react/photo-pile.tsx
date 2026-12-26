'use client'
// Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
// Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'

export interface PhotoPileProps {
  photos: PilePhoto[]
  label?: string
  onPick?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PhotoPile(props: PhotoPileProps) {
  const [controller] = useState(() => createPhotoPile({ photos: props.photos, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setPhotos(props.photos), [controller, props.photos])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'photo-pile', controller: controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="photo-pile" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="photo-pile-table">
        {state.photos.map((p) => (
          <figure key={p.id} data-slot="photo-pile-print" tabIndex={0} role="group" data-id={p.id} aria-label={p.label} style={{ '--i': p.i } as CSSProperties}>
            <img draggable="false" decoding="async" src={p.image} alt={p.alt} />
            {p.caption ? (
              <figcaption aria-hidden="true">{p.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
      <button type="button" data-slot="photo-pile-tidy" onClick={() => controller.toggle()}>{state.tidy ? 'Scatter' : 'Tidy up'}</button>
    </section>
  )
}
