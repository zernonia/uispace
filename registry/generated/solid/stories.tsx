// Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
// Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function Stories(props: StoriesProps) {
  const controller = createStories({
    items: props.items,
    index: props.index,
    seconds: props.seconds,
    author: props.author,
    avatar: props.avatar,
    time: props.time,
    onChange: (event) => props.onChange?.(event),
    onClose: (event) => props.onClose?.(event),
    onEnd: (event) => props.onEnd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.index, (value) => controller.setIndex(value))
  createEffect(() => props.seconds, (value) => controller.setSeconds(value))
  createEffect(() => props.author, (value) => controller.setAuthor(value))
  createEffect(() => props.avatar, (value) => controller.setAvatar(value))
  createEffect(() => props.time, (value) => controller.setTime(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stories', controller: controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="stories" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Stories" data-us="" ref={root} data-paused={state().paused ? '' : undefined} class={props.class}>
      <div data-slot="stories-stage">
        <For each={state().items} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <figure data-slot="stories-item" data-on={x$().on ? '' : undefined} aria-hidden={x$().on ? undefined : 'true'}>
              <Show when={x$().near}>
                <img draggable="false" decoding="async" src={x$().image} alt={x$().alt} />
              </Show>
            </figure>
          )}
        </For>
        <div data-slot="stories-bars" aria-hidden="true">
          <For each={state().items} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <span data-state={b$().on ? 'on' : b$().seen ? 'seen' : 'next'}><i></i></span>
            )}
          </For>
        </div>
        <header data-slot="stories-head">
          <Show when={state().avatar}>
            <img alt="" width="32" height="32" decoding="async" src={state().avatar} />
          </Show>
          <span><b>{state().author}</b><small>{state().time}</small></span>
          <button type="button" data-slot="stories-pause" aria-label={state().paused ? 'Play' : 'Pause'} onClick={() => controller.pause()}></button>
          <button type="button" data-slot="stories-close" aria-label="Close" onClick={() => controller.close()}></button>
        </header>
        <div data-slot="stories-words" aria-live="polite">
          <span data-slot="sr-only">{state().label}</span>
          <Show when={state().title}>
            <b>{state().title}</b>
          </Show>
          <Show when={state().text}>
            <p>{state().text}</p>
          </Show>
        </div>
      </div>
    </section>
  )
}
