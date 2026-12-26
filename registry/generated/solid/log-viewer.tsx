// Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'

export interface LogViewerProps {
  lines: LogLine[]
  heading?: string

  /** Added to the root element's classes. */
  class?: string
}

export function LogViewer(props: LogViewerProps) {
  const controller = createLogViewer({
    lines: props.lines,
    heading: props.heading,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'log-viewer', controller: controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="log-viewer" data-us="" ref={root} class={props.class}>
      <header data-slot="log-viewer-head">
        <b>{state().heading}</b>
        <div data-slot="log-viewer-levels" role="group" aria-label="Level">
          <For each={state().levels} keyed={(v: any) => v.id}>
            {(v$: () => any) => (
              <button type="button" data-level={v$().id} aria-pressed={v$().on ? 'true' : 'false'} onClick={() => controller.filter(v$().id)}>{v$().label}</button>
            )}
          </For>
        </div>
        <input type="search" data-slot="log-viewer-search" placeholder="Search logs" aria-label="Search logs" />
      </header>
      <ol data-slot="log-viewer-lines" tabindex="0" aria-live="polite">
        <For each={state().lines} keyed={(ln: any) => ln.id}>
          {(ln$: () => any) => (
            <li data-slot="log-viewer-line" data-level={ln$().level}>
              <time>{ln$().time}</time>
              <span data-slot="log-viewer-level">{ln$().level}</span>
              <span>{ln$().before}<mark>{ln$().hit}</mark>{ln$().after}</span>
            </li>
          )}
        </For>
      </ol>
      <Show when={state().none}>
        <p data-slot="log-viewer-empty">No lines match.</p>
      </Show>
      <Show when={state().paused}>
        <button type="button" data-slot="log-viewer-resume" onClick={() => controller.resume()}>↓ Follow new lines</button>
      </Show>
    </section>
  )
}
