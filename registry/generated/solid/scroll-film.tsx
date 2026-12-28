// Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
// A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'

export interface ScrollFilmProps {
  frames?: string[]
  draw?: FilmDraw
  captions?: FilmCaption[]
  screens?: number
  label?: string
  onProgress?: (event: { progress: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ScrollFilm(props: ScrollFilmProps) {
  const controller = createScrollFilm({
    frames: props.frames,
    draw: props.draw,
    captions: props.captions,
    screens: props.screens,
    label: props.label,
    onProgress: (event) => props.onProgress?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.frames, (value) => controller.setFrames(value))
  createEffect(() => props.draw, (value) => controller.setDraw(value))
  createEffect(() => props.captions, (value) => controller.setCaptions(value))
  createEffect(() => props.screens, (value) => controller.setScreens(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-film', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="scroll-film" data-us="" ref={root} class={props.class} style={{ '--screens': state().tall }}>
      <div data-slot="scroll-film-stage">
        <canvas data-slot="scroll-film-canvas" role="img" aria-label={state().label}></canvas>
        <div data-slot="scroll-film-captions">
          <For each={state().captions} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <div data-slot="scroll-film-caption" data-on={c$().on ? '' : undefined}>
                <b>{c$().title}</b>
                <Show when={c$().text}>
                  <p>{c$().text}</p>
                </Show>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
