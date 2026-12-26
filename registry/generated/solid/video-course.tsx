// Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
// A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createVideoCourse, type Lesson } from '@uispace/core/blocks/video-course'
import { VideoPlayer } from './video-player'
import { ProgressRing } from './progress-ring'

export interface VideoCourseProps {
  heading?: string
  subheading?: string
  course: string
  lessons: Lesson[]
  poster?: string
  src?: string
  onComplete?: (event: { id: string; done: number; total: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function VideoCourse(props: VideoCourseProps) {
  const controller = createVideoCourse({
    heading: props.heading,
    subheading: props.subheading,
    course: props.course,
    lessons: props.lessons,
    poster: props.poster,
    src: props.src,
    onComplete: (event) => props.onComplete?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.course, (value) => controller.setCourse(value))
  createEffect(() => props.lessons, (value) => controller.setLessons(value))
  createEffect(() => props.poster, (value) => controller.setPoster(value))
  createEffect(() => props.src, (value) => controller.setSrc(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-course', controller: controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="video-course" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="video-course-grid">
        <div data-slot="video-course-main">
          <VideoPlayer src={state().src} poster={state().poster} caption={state().caption} duration={state().duration} />
          <div data-slot="block-actions">
            <small>{state().caption}</small>
            <button type="button" data-slot="button" disabled={state().curDone} onClick={() => controller.complete()}>{state().markLabel}</button>
          </div>
        </div>
        <article data-slot="block-panel" data-panel="lessons">
          <header data-slot="block-panel-head"><h3>{state().course}</h3></header>
          <div data-slot="video-course-progress">
            <ProgressRing value={state().percent} />
            <b aria-live="polite">{state().doneText}</b>
          </div>
          <ol data-slot="video-course-list">
            <For each={state().list} keyed={(x: any) => x.id}>
              {(x$: () => any) => (
                <li>
                  <button type="button" aria-current={x$().on ? 'true' : undefined} data-done={x$().finished ? '' : undefined} onClick={() => controller.pick(x$().id)}>
                    <span aria-hidden="true">{x$().n}</span>
                    <span><b>{x$().title}</b><small>{x$().meta}</small></span>
                  </button>
                </li>
              )}
            </For>
          </ol>
        </article>
      </div>
    </section>
  )
}
