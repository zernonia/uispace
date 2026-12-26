'use client'
// Generated from registry/video-course/video-course.spec.mjs: edit the spec, then run `pnpm generate`.
// A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function VideoCourse(props: VideoCourseProps) {
  const [controller] = useState(() => createVideoCourse({ heading: props.heading, subheading: props.subheading, course: props.course, lessons: props.lessons, poster: props.poster, src: props.src }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onComplete: props.onComplete })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setCourse(props.course), [controller, props.course])
  useEffect(() => controller.setLessons(props.lessons), [controller, props.lessons])
  useEffect(() => controller.setPoster(props.poster), [controller, props.poster])
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'video-course', controller: controller, agent: {'actions':{'pick':'Play a lesson: pass its id.','complete':'Mark the lesson playing as complete.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="video-course" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="video-course-grid">
        <div data-slot="video-course-main">
          <VideoPlayer src={state.src} poster={state.poster} caption={state.caption} duration={state.duration} />
          <div data-slot="block-actions">
            <small>{state.caption}</small>
            <button type="button" data-slot="button" disabled={state.curDone} onClick={() => controller.complete()}>{state.markLabel}</button>
          </div>
        </div>
        <article data-slot="block-panel" data-panel="lessons">
          <header data-slot="block-panel-head"><h3>{state.course}</h3></header>
          <div data-slot="video-course-progress">
            <ProgressRing value={state.percent} />
            <b aria-live="polite">{state.doneText}</b>
          </div>
          <ol data-slot="video-course-list">
            {state.list.map((x) => (
              <li key={x.id}>
                <button type="button" aria-current={x.on ? 'true' : undefined} data-done={x.finished ? '' : undefined} onClick={() => controller.pick(x.id)}>
                  <span aria-hidden="true">{x.n}</span>
                  <span><b>{x.title}</b><small>{x.meta}</small></span>
                </button>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  )
}
