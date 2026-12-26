// Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'

export interface InlineCitationProps {
  text: string
  sources: Citation[]
  label?: string
  onOpen?: (event: { index: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function InlineCitation(props: InlineCitationProps) {
  const controller = createInlineCitation({
    text: props.text,
    sources: props.sources,
    label: props.label,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.sources, (value) => controller.setSources(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'inline-citation', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="inline-citation" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <p data-slot="inline-citation-text">
        <For each={state().parts} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <span>
              <Show when={x$().cite} fallback={<>
                {x$().text}
              </>}>
                <a data-slot="inline-citation-mark" target="_blank" rel="noopener" href={x$().href} data-id={x$().id} data-n={x$().n} data-on={state().at === x$().id ? '' : undefined} aria-label={x$().label} aria-describedby={state().at === x$().id ? 'inline-citation-source' : undefined}>{x$().text}</a>
              </Show>
            </span>
          )}
        </For>
      </p>
      <Show when={state().open}>
        <div data-slot="inline-citation-card" id="inline-citation-source" popover="manual" data-up={state().up ? '' : undefined} style={{ '--x': state().x, '--y': state().y }}>
          <span data-slot="inline-citation-site">
            <i aria-hidden="true">{state().source.n}</i>
            {state().source.site}
            <Show when={state().source.date}>
              <time>{state().source.date}</time>
            </Show>
          </span>
          <a data-slot="inline-citation-title" target="_blank" rel="noopener" tabindex="-1" href={state().source.url}>{state().source.title}</a>
          <Show when={state().source.quote}>
            <blockquote>{state().source.quote}</blockquote>
          </Show>
        </div>
      </Show>
    </div>
  )
}
