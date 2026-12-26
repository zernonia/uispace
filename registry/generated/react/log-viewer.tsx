'use client'
// Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'

export interface LogViewerProps {
  lines: LogLine[]
  heading?: string

  /** Added to the root element's classes. */
  className?: string
}

export function LogViewer(props: LogViewerProps) {
  const [controller] = useState(() => createLogViewer({ lines: props.lines, heading: props.heading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'log-viewer', controller: controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="log-viewer" data-us="" ref={root} className={props.className}>
      <header data-slot="log-viewer-head">
        <b>{state.heading}</b>
        <div data-slot="log-viewer-levels" role="group" aria-label="Level">
          {state.levels.map((v) => (
            <button key={v.id} type="button" data-level={v.id} aria-pressed={v.on ? 'true' : 'false'} onClick={() => controller.filter(v.id)}>{v.label}</button>
          ))}
        </div>
        <input type="search" data-slot="log-viewer-search" placeholder="Search logs" aria-label="Search logs" />
      </header>
      <ol data-slot="log-viewer-lines" tabIndex={0} aria-live="polite">
        {state.lines.map((ln) => (
          <li key={ln.id} data-slot="log-viewer-line" data-level={ln.level}>
            <time>{ln.time}</time>
            <span data-slot="log-viewer-level">{ln.level}</span>
            <span>{ln.before}<mark>{ln.hit}</mark>{ln.after}</span>
          </li>
        ))}
      </ol>
      {state.none ? (
        <p data-slot="log-viewer-empty">No lines match.</p>
      ) : null}
      {state.paused ? (
        <button type="button" data-slot="log-viewer-resume" onClick={() => controller.resume()}>↓ Follow new lines</button>
      ) : null}
    </section>
  )
}
