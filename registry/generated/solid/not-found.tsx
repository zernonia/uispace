// Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
// A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'

export interface NotFoundProps {
  code?: string
  title: string
  subtitle?: string
  links?: PageLink[]
  placeholder?: string
  onFind?: (event: { query: string }) => void
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function NotFound(props: NotFoundProps) {
  const controller = createNotFound({
    code: props.code,
    title: props.title,
    subtitle: props.subtitle,
    links: props.links,
    placeholder: props.placeholder,
    onFind: (event) => props.onFind?.(event),
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.code, (value) => controller.setCode(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.links, (value) => controller.setLinks(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'not-found', controller: controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="not-found" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="not-found-layout">
        <p data-slot="not-found-code">
          <span data-slot="sr-only">{'Error ' + state().code}</span>
          <For each={state().digits} keyed={(d: any) => d.id}>
            {(d$: () => any) => (
              <span data-slot="not-found-digit" aria-hidden="true" style={{ '--i': d$().index }}>{d$().d}</span>
            )}
          </For>
        </p>
        <h1>{state().title}</h1>
        <p data-slot="not-found-subtitle">{state().subtitle}</p>
        <form data-slot="not-found-search" role="search">
          <input type="search" name="q" aria-label="Search the site" placeholder={state().placeholder} />
          <button type="submit" data-slot="button" data-variant="solid">Search</button>
        </form>
        <Show when={state().links.length}>
          <ul data-slot="not-found-links">
            <For each={state().links} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <li>
                  <button type="button" data-slot="not-found-link" onClick={() => controller.navigate(l$().id)}><strong>{l$().label}</strong><span>{l$().text}</span></button>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </div>
    </section>
  )
}
