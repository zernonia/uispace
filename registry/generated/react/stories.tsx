'use client'
// Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
// Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createStories, type Story } from '@uispace/core/stories'

export interface StoriesProps {
  items: Story[]
  index?: number
  seconds?: number
  author?: string
  avatar?: string
  time?: string
  onChange?: (event: { index: number; item: Story }) => void
  onClose?: (event: { swiped: boolean }) => void
  onEnd?: (event: object) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Stories(props: StoriesProps) {
  const [controller] = useState(() => createStories({ items: props.items, index: props.index, seconds: props.seconds, author: props.author, avatar: props.avatar, time: props.time }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onClose: props.onClose, onEnd: props.onEnd })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setIndex(props.index), [controller, props.index])
  useEffect(() => controller.setSeconds(props.seconds), [controller, props.seconds])
  useEffect(() => controller.setAuthor(props.author), [controller, props.author])
  useEffect(() => controller.setAvatar(props.avatar), [controller, props.avatar])
  useEffect(() => controller.setTime(props.time), [controller, props.time])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'stories', controller: controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="stories" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Stories" data-us="" ref={root} data-paused={state.paused ? '' : undefined} className={props.className}>
      <div data-slot="stories-stage">
        {state.items.map((x) => (
          <figure key={x.id} data-slot="stories-item" data-on={x.on ? '' : undefined} aria-hidden={x.on ? undefined : 'true'}>
            {x.near ? (
              <img draggable="false" decoding="async" src={x.image} alt={x.alt} />
            ) : null}
          </figure>
        ))}
        <div data-slot="stories-bars" aria-hidden="true">
          {state.items.map((b) => (
            <span key={b.id} data-state={b.on ? 'on' : b.seen ? 'seen' : 'next'}><i></i></span>
          ))}
        </div>
        <header data-slot="stories-head">
          {state.avatar ? (
            <img alt="" width="32" height="32" decoding="async" src={state.avatar} />
          ) : null}
          <span><b>{state.author}</b><small>{state.time}</small></span>
          <button type="button" data-slot="stories-pause" aria-label={state.paused ? 'Play' : 'Pause'} onClick={() => controller.pause()}></button>
          <button type="button" data-slot="stories-close" aria-label="Close" onClick={() => controller.close()}></button>
        </header>
        <div data-slot="stories-words" aria-live="polite">
          <span data-slot="sr-only">{state.label}</span>
          {state.title ? (
            <b>{state.title}</b>
          ) : null}
          {state.text ? (
            <p>{state.text}</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
