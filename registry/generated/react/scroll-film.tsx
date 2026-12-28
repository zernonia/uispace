'use client'
// Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
// A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'

export interface ScrollFilmProps {
  frames?: string[]
  draw?: FilmDraw
  captions?: FilmCaption[]
  screens?: number
  label?: string
  onProgress?: (event: { progress: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ScrollFilm(props: ScrollFilmProps) {
  const [controller] = useState(() => createScrollFilm({ frames: props.frames, draw: props.draw, captions: props.captions, screens: props.screens, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onProgress: props.onProgress })
  })
  useEffect(() => controller.setFrames(props.frames), [controller, props.frames])
  useEffect(() => controller.setDraw(props.draw), [controller, props.draw])
  useEffect(() => controller.setCaptions(props.captions), [controller, props.captions])
  useEffect(() => controller.setScreens(props.screens), [controller, props.screens])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'scroll-film', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="scroll-film" data-us="" ref={root} className={props.className} style={{ '--screens': state.tall } as CSSProperties}>
      <div data-slot="scroll-film-stage">
        <canvas data-slot="scroll-film-canvas" role="img" aria-label={state.label}></canvas>
        <div data-slot="scroll-film-captions">
          {state.captions.map((c) => (
            <div key={c.id} data-slot="scroll-film-caption" data-on={c.on ? '' : undefined}>
              <b>{c.title}</b>
              {c.text ? (
                <p>{c.text}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
