'use client'
// Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
// Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'

export interface ImageAnnotatorProps {
  src: string
  pins: AnnotatorPin[]
  me: { name: string; image?: string }
  alt?: string
  readonly?: boolean
  onChange?: (event: { pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ImageAnnotator(props: ImageAnnotatorProps) {
  const [controller] = useState(() => createImageAnnotator({ src: props.src, pins: props.pins, me: props.me, alt: props.alt, readonly: props.readonly }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setPins(props.pins), [controller, props.pins])
  useEffect(() => controller.setMe(props.me), [controller, props.me])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setReadonly(props.readonly), [controller, props.readonly])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'image-annotator', controller: controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="image-annotator" data-us="" ref={root} aria-label={state.alt || 'Picture with comments'} data-writable={state.writable ? '' : undefined} className={props.className}>
      <div data-slot="image-annotator-photo">
        <img draggable="false" src={state.src} alt={state.alt} />
        {state.pins.map((p) => (
          <span key={p.id} data-slot="image-annotator-spot" data-open={p.open ? '' : undefined} data-resolved={p.resolved ? '' : undefined} data-new={p.isNew ? '' : undefined} data-moving={p.moving ? '' : undefined} style={{ '--x': p.x, '--y': p.y } as CSSProperties}>
            <Popover open={p.open} onOpenChange={($value: any) => controller.setOpen(p.id, $value)}>
              <PopoverTrigger data-part="image-annotator-pin" data-pin={p.id} aria-label={p.label}>
                {p.face ? (
                  <img alt="" draggable="false" decoding="async" src={p.face} />
                ) : null}
                <b aria-hidden="true">{p.n}</b>
              </PopoverTrigger>
              <PopoverContent data-part="image-annotator-panel" data-us="" data-pin={p.id} aria-label={p.title} side="right" align="start">
                <header>
                  <b>{p.title}</b>
                  {!p.isNew && state.writable ? (
                    <button type="button" onClick={() => controller.settle(p.id)}>{p.settle}</button>
                  ) : null}
                </header>
                {p.notes.map((x) => (
                  <div key={x.id} data-slot="image-annotator-note">
                    {x.image ? (
                      <img alt="" draggable="false" decoding="async" src={x.image} />
                    ) : (
                      <i aria-hidden="true">{x.initial}</i>
                    )}
                    <div>
                      <span><b>{x.author}</b><small>{x.time}</small></span>
                      <p>{x.text}</p>
                    </div>
                  </div>
                ))}
                {state.writable ? (
                  <div data-slot="image-annotator-write">
                    <textarea placeholder={p.hint} aria-label={p.hint}></textarea>
                    <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.send(p.id)}>{p.send}</button>
                  </div>
                ) : null}
              </PopoverContent>
            </Popover>
          </span>
        ))}
      </div>
      <footer data-slot="image-annotator-foot">
        <span role="status">{state.count}</span>
        {state.done > 0 ? (
          <button type="button" data-slot="image-annotator-link" aria-pressed={state.settled ? 'true' : 'false'} onClick={() => controller.toggleSettled()}>{state.doneLabel}</button>
        ) : null}
        {state.writable ? (
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.add()}>Add a comment</button>
        ) : null}
      </footer>
    </section>
  )
}
