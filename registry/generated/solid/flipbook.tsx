// Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
// A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'

export interface FlipbookProps {
  pages: FlipPage[]
  page?: number
  ratio?: number
  label?: string
  onPageChange?: (event: { page: number; pages: number[] }) => void
  renderSheet?: (leaf: FlipPage) => JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Flipbook(props: FlipbookProps) {
  const controller = createFlipbook({
    pages: props.pages,
    page: props.page,
    ratio: props.ratio,
    label: props.label,
    onPageChange: (event) => props.onPageChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.pages, (value) => controller.setPages(value))
  createEffect(() => props.page, (value) => controller.setPage(value))
  createEffect(() => props.ratio, (value) => controller.setRatio(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flipbook', controller: controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="flipbook" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="flipbook-stage">
        <For each={state().pages} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <article data-slot="flipbook-page" data-index={state().pages.indexOf(p$())} data-tinted={p$().color ? '' : undefined} data-full={p$().image && !p$().text ? '' : undefined} style={{ '--tint': p$().color ?? '' }}>
              {props.renderSheet ? props.renderSheet(p$()) : (
                <>
                  <Show when={p$().image}>
                    <img draggable="false" decoding="async" src={p$().image ?? ''} alt={p$().alt ?? ''} />
                  </Show>
                  <Show when={p$().eyebrow || p$().title || p$().text}>
                    <div data-slot="flipbook-words">
                      <Show when={p$().eyebrow}>
                        <small>{p$().eyebrow ?? ''}</small>
                      </Show>
                      <Show when={p$().title}>
                        <h3>{p$().title ?? ''}</h3>
                      </Show>
                      <Show when={p$().text}>
                        <p>{p$().text ?? ''}</p>
                      </Show>
                    </div>
                  </Show>
                </>
              )}
            </article>
          )}
        </For>
        <div data-slot="flipbook-paper" aria-hidden="true"></div>
        <div data-slot="flipbook-cast" aria-hidden="true"><i></i></div>
        <div data-slot="flipbook-gloss" aria-hidden="true"><i></i></div>
      </div>
      <footer data-slot="flipbook-foot">
        <button type="button" data-slot="flipbook-step" aria-label="Previous page" disabled={state().first} onClick={() => controller.previous()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.500 4-4 4 4 4"></path></svg>
        </button>
        <span aria-hidden="true">{state().place}</span>
        <span data-slot="sr-only" role="status">{state().said}</span>
        <button type="button" data-slot="flipbook-step" aria-label="Next page" disabled={state().final} onClick={() => controller.next()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.500 4 4 4-4 4"></path></svg>
        </button>
      </footer>
    </section>
  )
}
